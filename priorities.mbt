///|
/// A missing texture may account for thousands of pointer errors. A group
/// expresses an inspection target, not a guarantee of one automatic fix.
#derive(ToJson)
priv struct Check {
  code : String
  target : String
  guid : String
  file_id : String
  reports : Int32
  affected_files : Int32
  scene_count : Int32
  scenes : Array[String]
  sample : Site
}

///|
priv struct Cluster {
  key : String
  members : Array[Event]
}

///|
/// Never group unrelated assets by numeric file ID alone. In particular,
/// many assets can use 11400000, and local object IDs repeat across files.
fn check_key(e : Event) -> String {
  match e.code {
    "ambiguous-ref" | "duplicate-guid" => "duplicate-guid/" + e.guid
    "lost-guid" => "lost-guid/" + e.guid
    "lost-object" => "lost-object/" + e.guid + "/" + e.file_id
    "lost-local" => "lost-local/" + e.file_id + "/" + e.file
    _ => e.code + "/" + e.file
  }
}

///|
fn group_errors(items : Array[Event]) -> Array[Cluster] {
  let index : Map[String, Array[Event]] = Map([])
  for item in items {
    if item.level == "error" {
      let key = check_key(item)
      index.get_or_init(key, fn() { [] }).push(item)
    }
  }
  let groups : Array[Cluster] = []
  for key, members in index {
    groups.push({ key, members, })
  }
  groups.sort_by(fn(a, b) {
    let by_size = b.members.length().compare(a.members.length())
    if by_size != 0 {
      by_size
    } else {
      a.key.compare(b.key)
    }
  })
  groups
}

///|
/// The forward edges are unambiguous in-scope GUID references. Reversing
/// them once lets us walk from a broken consumer to *all* referring scenes.
/// De-duplicating identical file edges suffices for reachability.
fn reversed_edges(graph : Graph) -> Map[String, Array[String]] {
  let incoming : Map[String, Array[String]] = Map([])
  for consumer, outgoing in graph.edges {
    let seen : Map[String, Bool] = Map([])
    for edge in outgoing {
      if !seen.contains(edge.to) {
        seen[edge.to] = true
        incoming.get_or_init(edge.to, fn() { [] }).push(consumer)
      }
    }
  }
  incoming
}

///|
fn check_group(
  group : Cluster,
  incoming : Map[String, Array[String]],
  scenes : Array[String],
) -> Check {
  let found : Map[String, Bool] = Map([])
  let queue : Array[String] = []
  let mut main = group.members[0]
  let mut example = main
  for item in group.members {
    let file = stem(item.file)
    if !found.contains(file) {
      queue.push(file)
      found[file] = true
    }
    if item.code == "duplicate-guid" {
      main = item
    }
    if item.line > 0 && example.line == 0 {
      example = item
    }
  }
  let direct = queue.length()
  let mut head = 0
  while head < queue.length() {
    let file = queue[head]
    head += 1
    if incoming.get(file) is Some(consumers) {
      for parent in consumers {
        if !found.contains(parent) {
          queue.push(parent)
          found[parent] = true
        }
      }
    }
  }
  let examples : Array[String] = []
  let mut total = 0
  for scene in scenes {
    if found.contains(scene) {
      total += 1
      if examples.length() < 4 {
        examples.push(scene)
      }
    }
  }
  let target = match main.code {
    "lost-guid" => main.previous
    "lost-object" if main.related.length() > 0 => main.related[0]
    _ => main.file
  }
  let file_id = match main.code {
    "lost-object" | "lost-local" => main.file_id
    _ => ""
  }
  {
    code: main.code,
    target,
    guid: main.guid,
    file_id,
    reports: group.members.length(),
    affected_files: direct,
    scene_count: total,
    scenes: examples,
    sample: { file: example.file, line: example.line, },
  }
}

///|
/// The limit applies only to the list of priorities, not to group_count,
/// raw totals, or the number of events considered for each selected group.
fn priorities(
  fresh : Catalog,
  graph : Graph,
  items : Array[Event],
) -> (Int32, Array[Check]) {
  let groups = group_errors(items)
  let checks : Array[Check] = []
  if groups.is_empty() {
    return (0, checks)
  }
  let incoming = reversed_edges(graph)
  let scenes : Array[String] = []
  for file in fresh.entries {
    if file.path.to_lower().has_suffix(".unity") {
      scenes.push(file.path)
    }
  }
  for group in groups {
    if checks.length() >= 10 {
      break
    }
    checks.push(check_group(group, incoming, scenes))
  }
  (groups.length(), checks)
}
