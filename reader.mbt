///|
/// Common block scalars, comments and quoted descriptions must never turn
/// into pointers. A flow collection may wrap across physical lines.
priv struct Reader {
  refs : Array[Link]
  mut owner : String
  mut indent : Int32
  mut quote : Char
  mut escaped : Bool
  mut depth : Int32
  mut start : Int32
  mut length : Int32
  mut maybe : Bool
  mut partial : Bool
  text : StringBuilder
}

///|
fn reader() -> Reader {
  {
    refs: [],
    owner: "",
    indent: -1,
    quote: ' ',
    escaped: false,
    depth: 0,
    start: 0,
    length: 0,
    maybe: false,
    partial: false,
    text: StringBuilder(),
  }
}

///|
fn zero_guid(id : String) -> Bool {
  id == "00000000000000000000000000000000"
}

///|
fn Reader::close_map(r : Reader) -> Unit {
  let payload = r.text.to_string()
  if !payload.contains("fileID") {
    return
  }
  let mut file_id = ""
  let mut guid = ""
  let mut seen_type = false
  let mut seen_id = false
  let mut bad = false
  for term in payload.split(",") {
    if term.trim().is_empty() {
      continue
    }
    guard term.split_once(":") is Some((key, value)) else {
      bad = true
      break
    }
    let raw = value.trim()
    match key.trim() {
      "fileID" if !seen_id => {
        seen_id = true
        file_id = decimal(raw).unwrap_or("")
      }
      "guid" if guid == "" => guid = normalize_guid(raw).unwrap_or("?")
      "type" if !seen_type => {
        if decimal(raw) is None {
          bad = true
        }
        seen_type = true
      }
      _ => bad = true
    }
  }
  if file_id == "" || guid == "?" || bad {
    r.partial = true
    return
  }
  if file_id != "0" && !zero_guid(guid) {
    r.refs.push({ line: r.start, guid, file_id, owner: r.owner, })
  }
}

///|
fn Reader::flow(r : Reader, line : StringView, number : Int32) -> Unit {
  let mut previous = ' '
  let mut before = ' '
  let mut prefix = true
  let mut scalar = false
  for c in line {
    if r.quote != ' ' {
      if r.escaped {
        r.escaped = false
      } else if c == '\\' && r.quote == '"' {
        r.escaped = true
      } else if c == r.quote {
        r.quote = ' '
      }
      previous = c
      before = c
      prefix = false
      continue
    }
    if c == '#' && previous.is_ascii_whitespace() {
      break
    }
    if c.is_ascii_whitespace() {
      if r.maybe && !previous.is_ascii_whitespace() {
        r.text.write_char(' ')
      }
      previous = c
      continue
    }
    let value_start = prefix ||
      before == ':' ||
      before == '[' ||
      before == ',' ||
      (before == '-' && previous.is_ascii_whitespace())
    if (c == '"' || c == '\'') && value_start {
      r.quote = c
      if r.depth > 0 {
        if r.text.to_string().contains("fileID") {
          r.partial = true
        }
        r.maybe = false
      }
    } else if c == '{' {
      if r.depth == 0 && !value_start {
        break
      }
      r.depth += 1
      r.maybe = true
      r.text.reset()
      r.length = 0
      r.start = number
    } else if c == '}' && r.depth > 0 {
      if r.maybe {
        r.close_map()
      }
      r.depth -= 1
      r.maybe = false
    } else if r.maybe {
      r.length += 1
      if r.length > 1024 {
        r.partial = true
        r.maybe = false
      } else {
        r.text.write_char(c)
      }
    } else if r.depth == 0 && (c == '|' || c == '>') && before == ':' {
      scalar = true
    }
    before = c
    previous = c
    prefix = false
  }
  if r.maybe {
    r.text.write_char(' ')
    if number - r.start > 12 {
      r.partial = true
      r.maybe = false
    }
  }
  if scalar {
    r.indent = line.length() - line.trim_start().length()
  }
}

///|
fn header_id(line : StringView) -> String? {
  guard line.has_prefix("--- !u!") else { return None }
  guard line.after(" &") is Some(ident) else { return None }
  let value = ident.before(" ").unwrap_or(ident)
  decimal(value)
}

///|
fn parse_file(path : String, source : String, state : String) -> Fact {
  let kind = file_kind(path)
  if state != "" {
    return blank(path, kind, status=state)
  }
  if kind != "meta" && kind != "yaml" {
    return blank(path, kind)
  }
  if source.has_prefix("version https://git-lfs.github.com/spec/") {
    return blank(path, kind, status="lfs")
  }
  if source.contains("\u{0000}") {
    return blank(path, kind, status="binary")
  }
  let root = source.strip_prefix("\u{FEFF}").unwrap_or(source[:])
  if kind == "yaml" && !(root.has_prefix("%YAML") || root.has_prefix("--- !u!")) {
    return blank(path, kind, status="unsupported")
  }
  let r = reader()
  let block = block_pointer()
  let anchors : Array[String] = []
  let index : Map[String, Bool] = Map([])
  let mut id = ""
  let mut declarations = 0
  let mut folder = false
  let mut number = 0
  let mut conflict = false
  for raw in root.split("\n") {
    number += 1
    let line = raw.trim_end()
    if line.is_empty() {
      continue
    }
    let clean = line.trim_start()
    if r.indent >= 0 {
      if line.length() - clean.length() > r.indent {
        continue
      }
      r.indent = -1
    }
    if line.has_prefix("<<<<<<< ") ||
      line.has_prefix(">>>>>>> ") ||
      line == "=======" {
      conflict = true
    }
    if r.quote == ' ' && r.depth == 0 {
      block.step(r, line, clean, number)
      if kind == "meta" {
        if line.strip_prefix("guid:") is Some(value) {
          declarations += 1
          let token = value.before(" #").unwrap_or(value).trim()
          id = normalize_guid(token).unwrap_or("")
          continue
        }
        if line.strip_prefix("folderAsset:") is Some(value) {
          folder = value.trim() == "yes"
          continue
        }
      }
      if line.has_prefix("--- !u!") {
        match header_id(line) {
          Some(anchor) if anchor != "0" && !index.contains(anchor) => {
            anchors.push(anchor)
            r.owner = anchor
            index[anchor] = true
          }
          _ => r.partial = true
        }
        continue
      }
      if !(line.contains("{") ||
        line.contains("|") ||
        line.contains(">") ||
        line.contains("\"") ||
        line.contains("'")) {
        continue
      }
    }
    r.flow(line, number)
  }
  block.finish(r)
  if conflict {
    return blank(path, kind, status="conflict")
  }
  if kind == "meta" && (declarations != 1 || id == "" || zero_guid(id)) {
    return blank(path, kind, status="bad-meta")
  }
  if kind == "yaml" && anchors.is_empty() {
    return blank(path, kind, status="unsupported")
  }
  let status = if r.partial || r.quote != ' ' || r.depth != 0 {
    "partial"
  } else {
    ""
  }
  { path, kind, guid: id, folder, anchors, links: r.refs, status, }
}

///|
/// Return only file facts, never free text from the imported asset.
#export_name("scan")
pub fn scan(path : String, text : String, status : String) -> String {
  @json.to_json(parse_file(path, text, status)).stringify()
}
