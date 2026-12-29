///|
/// A small block-style Unity reference. Only a value with its own indented
/// mapping, or an item in a sequence, can introduce a PPtr. Arbitrary parent
/// records with a similarly named field must not donate their GUID to it.
priv struct BlockPointer {
  mut parent : Int32
  mut column : Int32
  mut id_line : Int32
  mut file_id : String
  mut guid : String
  mut has_guid : Bool
  mut has_type : Bool
  mut invalid : Bool
}

///|
fn block_pointer() -> BlockPointer {
  {
    parent: -1,
    column: -1,
    id_line: 0,
    file_id: "",
    guid: "",
    has_guid: false,
    has_type: false,
    invalid: false,
  }
}

///|
/// Emit at a boundary, so duplicate keys and unrelated siblings can invalidate
/// the whole mapping. The caller flushes before changing the current owner.
fn BlockPointer::finish(b : BlockPointer, r : Reader) -> Unit {
  if b.id_line > 0 {
    if b.invalid || b.file_id.is_empty() {
      r.partial = true
    } else if b.file_id != "0" && !zero_guid(b.guid) {
      r.refs.push({
        line: b.id_line,
        file_id: b.file_id,
        guid: b.guid,
        owner: r.owner,
      })
    }
  }
  b.id_line = 0
  b.column = -1
  b.file_id = ""
  b.guid = ""
  b.has_type = false
  b.has_guid = false
  b.invalid = false
}

///|
fn BlockPointer::take(
  b : BlockPointer,
  key : StringView,
  value : StringView,
  number : Int32,
) -> Unit {
  match key {
    "fileID" if b.id_line == 0 => {
      b.id_line = number
      b.file_id = decimal(value).unwrap_or("")
    }
    "guid" if !b.has_guid => {
      b.has_guid = true
      match normalize_guid(value) {
        Some(id) => b.guid = id
        None => b.invalid = true
      }
    }
    "type" if !b.has_type => {
      b.has_type = true
      if decimal(value) is None {
        b.invalid = true
      }
    }
    _ => b.invalid = true
  }
}

///|
/// Called outside flow collections, quoted text and literal/folded scalars.
/// Keep at most one candidate. A pointer is flat: nesting inside it is an
/// unsupported shape, so report partial coverage rather than guessing.
fn BlockPointer::step(
  b : BlockPointer,
  r : Reader,
  line : StringView,
  clean : StringView,
  number : Int32,
) -> Unit {
  if clean.has_prefix("#") {
    return
  }
  let indent = line.length() - clean.length()
  let item = clean == "-" || clean.has_prefix("- ")
  let content = if item {
    clean.strip_prefix("-").unwrap_or(clean).trim_start()
  } else {
    clean
  }
  let eligible = item || (b.parent >= 0 && indent > b.parent)
  b.parent = -1
  if b.column >= 0 && (indent != b.column || item) {
    if indent > b.column {
      b.invalid = true
    }
    b.finish(r)
  }
  let column = line.length() - content.length()
  if item && (content.is_empty() || content.has_prefix("#")) {
    b.parent = indent
    return
  }
  guard content.split_once(":") is Some((name, suffix)) else {
    if b.column >= 0 {
      b.invalid = true
      b.finish(r)
    }
    return
  }
  let key = name.trim_end()
  let value = suffix.before(" #").unwrap_or(suffix).trim()
  let pointer_key = key == "fileID" || key == "guid" || key == "type"
  if b.column >= 0 {
    if pointer_key {
      b.take(key, value, number)
      return
    }
    b.invalid = true
    b.finish(r)
  }
  if value.is_empty() && key != "fileID" {
    b.parent = column
  } else if pointer_key && eligible {
    b.column = column
    b.take(key, value, number)
  } else if key == "fileID" {
    // A standalone field among unrelated keys has no reliable owner.
    r.partial = true
  }
}
