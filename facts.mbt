///|
/// A pointer records its source line and the owning serialized object's ID.
/// IDs are decimal strings so large Int64 values survive the JS boundary.
#derive(@json.FromJson, ToJson)
priv struct Link {
  line : Int32
  guid : String
  file_id : String
  owner : String
}

///|
#derive(@json.FromJson, ToJson)
priv struct Fact {
  path : String
  kind : String
  guid : String
  folder : Bool
  anchors : Array[String]
  links : Array[Link]
  status : String
}

///|
fn blank(path : String, kind : String, status~ : String = "") -> Fact {
  { path, kind, guid: "", folder: false, anchors: [], links: [], status, }
}

///|
fn normalize_guid(v : StringView) -> String? {
  if v.length() != 32 {
    return None
  }
  for ch in v {
    if !(ch.is_ascii_digit() ||
      (ch >= 'a' && ch <= 'f') ||
      (ch >= 'A' && ch <= 'F')) {
      return None
    }
  }
  Some(v.to_owned().to_lower())
}

///|
fn decimal(v : StringView) -> String? {
  let neg = v.has_prefix("-")
  let digits = v.strip_prefix("-").unwrap_or(v)
  if digits.is_empty() || digits.length() > 19 {
    return None
  }
  for c in digits {
    if !c.is_ascii_digit() {
      return None
    }
  }
  let n = digits.trim_start(chars="0")
  if n.is_empty() {
    return Some("0")
  }
  let raw = n.to_owned()
  if raw.length() == 19 &&
    raw > (if neg { "9223372036854775808" } else { "9223372036854775807" }) {
    return None
  }
  Some(if neg { "-" + raw } else { raw })
}

///|
fn opaque_container(path : String) -> Bool {
  for ext in [".bundle", ".framework", ".plugin", ".xcframework"] {
    if path.has_suffix(ext) {
      return true
    }
  }
  false
}

///|
/// Inputs are slash-separated, relative to the project root. Hosts use the
/// result before opening any payload. Name-only assets are never decoded.
#export_name("file_kind")
pub fn file_kind(path : String) -> String {
  if !path.has_prefix("Assets/") || path.contains("\\") {
    return "invalid"
  }
  let key = path.strip_suffix(".meta").unwrap_or(path[:])
  let mut last = ""
  let mut streaming = false
  for c in path {
    if c.is_ascii_control() {
      return "invalid"
    }
  }
  for part in key.split("/") {
    if part.is_empty() || part == "." || part == ".." {
      return "invalid"
    }
    if opaque_container(last) {
      return "ignore"
    }
    last = part.to_owned().to_lower()
    if (part.has_prefix(".") && !streaming) ||
      part.has_suffix("~") ||
      last == "cvs" ||
      last.has_suffix(".tmp") {
      return "ignore"
    }
    if last == "streamingassets" {
      streaming = true
    }
  }
  if path.has_suffix(".meta") {
    return "meta"
  }
  for
    ext in [
      ".unity", ".prefab", ".mat", ".asset", ".anim", ".controller", ".overridecontroller",
      ".playable", ".mask", ".terrainlayer", ".mixer", ".fontsettings", ".guiskin",
      ".spriteatlas", ".preset", ".rendertexture", ".physicsmaterial2d", ".physicmaterial",
      ".lighting", ".shadervariants",
    ] {
    if last.has_suffix(ext) {
      return "yaml"
    }
  }
  "name"
}
