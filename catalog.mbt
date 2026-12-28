///|
#derive(ToJson)
priv struct Event {
  level : String
  code : String
  file : String
  line : Int32
  guid : String
  file_id : String
  owner : String
  previous : String
  related : Array[String]
  detail : String
  via : Array[Site]
}

///|
#derive(ToJson)
priv struct Site {
  file : String
  line : Int32
}

///|
priv struct Catalog {
  entries : Array[Fact]
  files : Map[String, Fact]
  by_path : Map[String, String]
  by_guid : Map[String, Array[String]]
  objects : Map[String, Map[String, Bool]]
  mut meta_gap : Bool
  mut incomplete : Int32
  mut asset_count : Int32
  mut ignored : Int32
}

///|
fn Catalog::solo(c : Catalog, guid : String) -> String? {
  match c.by_guid.get(guid) {
    Some([path]) => Some(path)
    _ => None
  }
}

///|
fn stem(path : String) -> String {
  match path.strip_suffix(".meta") {
    Some(p) => p.to_owned()
    None => path
  }
}

///|
fn event(
  level : String,
  code : String,
  file : String,
  line~ : Int32 = 0,
  guid~ : String = "",
  file_id~ : String = "",
  owner~ : String = "",
  previous~ : String = "",
  related~ : Array[String] = [],
  detail~ : String = "",
) -> Event {
  {
    level,
    code,
    file,
    line,
    guid,
    file_id,
    owner,
    previous,
    related,
    detail,
    via: [],
  }
}

///|
/// A snapshot has one row per file. Its index contains only usable pairs.
/// Folder metadata can survive an empty directory in version control.
fn catalog(rows : Array[Fact], notes : Array[Event]) -> Catalog {
  let c : Catalog = {
    entries: [],
    files: Map([]),
    by_path: Map([]),
    by_guid: Map([]),
    objects: Map([]),
    meta_gap: false,
    incomplete: 0,
    asset_count: 0,
    ignored: 0,
  }
  let folded : Map[String, String] = Map([])
  let dirs : Map[String, Bool] = Map([])
  rows.sort_by_key(fn(row) { row.path })
  for row in rows {
    let path = row.path
    if row.kind == "ignore" {
      c.ignored += 1
      continue
    }
    if row.kind == "invalid" || c.files.contains(path) {
      notes.push(event("error", "invalid-input", path))
      c.meta_gap = true
      continue
    }
    c.entries.push(row)
    c.files[path] = row
    if row.kind != "meta" {
      c.asset_count += 1
    }
    let lower = path.to_lower()
    match folded.get(lower) {
      Some(other) if row.kind != "meta" =>
        notes.push(event("error", "path-collision", path, related=[other]))
      None => folded[lower] = path
      _ => ()
    }
    let mut parent = path
    while parent.rev_find("/") is Some(i) {
      parent = parent[:i].to_owned()
      if parent == "Assets" || dirs.contains(parent) {
        break
      }
      dirs[parent] = true
    }
    if row.status != "" {
      let hard = row.status == "bad-meta" || row.status == "conflict"
      let code = if hard { row.status } else { "coverage" }
      notes.push(
        event(
          if hard {
            "error"
          } else {
            "warning"
          },
          code,
          path,
          detail=row.status,
        ),
      )
      c.incomplete += 1
      if row.kind == "meta" && row.guid == "" {
        c.meta_gap = true
      }
    }
    if row.kind == "yaml" && row.status == "" {
      let anchors : Map[String, Bool] = Map([])
      for item in row.anchors {
        anchors[item] = true
      }
      c.objects[path] = anchors
    }
  }
  for row in c.entries {
    let path = row.path
    if row.kind != "meta" {
      if !c.files.contains(path + ".meta") {
        notes.push(event("error", "missing-meta", path))
      }
      continue
    }
    let target = stem(path)
    if row.guid == "" {
      continue
    }
    if row.folder && c.files.contains(target) {
      notes.push(event("error", "folder-mismatch", path, guid=row.guid))
      continue
    }
    if !row.folder && !c.files.contains(target) && !dirs.contains(target) {
      notes.push(event("warning", "orphan-meta", path, guid=row.guid))
      continue
    }
    c.by_path[target] = row.guid
    c.by_guid.get_or_init(row.guid, fn() { [] }).push(target)
  }
  for id, paths in c.by_guid {
    if paths.length() > 1 {
      notes.push(
        event("error", "duplicate-guid", paths[0], guid=id, related=paths),
      )
    }
  }
  c
}

///|
fn changes(old : Catalog, fresh : Catalog, issues : Array[Event]) -> Unit {
  for path, id in fresh.by_path {
    if old.by_path.get(path) is Some(before) && id != before {
      issues.push(
        event("warning", "replaced-guid", path, guid=id, previous=before),
      )
    }
    if fresh.solo(id) is Some(_) && old.solo(id) is Some(from) && from != path {
      let case_only = from.to_lower() == path.to_lower()
      issues.push(
        event(
          if case_only {
            "warning"
          } else {
            "info"
          },
          if case_only {
            "case-move"
          } else {
            "moved"
          },
          path,
          guid=id,
          previous=from,
        ),
      )
    }
  }
}
