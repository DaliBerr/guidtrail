///|
/// A single project revision. The builder retains parsed facts, not file
/// contents. Create another builder for a different revision. Use the same
/// project-relative paths and inclusion policy for all four revisions.
struct Snapshot {
  entries : Map[String, Fact]
}

///|
/// Host mistakes are separate from findings in Unity data. A failed
/// insertion never overwrites an earlier entry.
pub(all) suberror SnapshotError {
  BadPath(String)
  DuplicatePath(String)
  EmptySnapshot(String)
}

///|
/// Why a text payload could not be inspected. Recording the reason keeps
/// an unreadable target from silently turning into evidence of deletion.
pub(all) enum Unreadable {
  Binary
  TextLimit
  InvalidEncoding
}

///|
/// Start with an empty set of files. Empty snapshots cannot be audited.
pub fn Snapshot::new() -> Snapshot {
  { entries: Map([]), }
}

///|
fn Snapshot::insert(
  self : Snapshot,
  path : String,
  body : String,
  state : String,
) -> Unit raise SnapshotError {
  let kind = file_kind(path)
  if kind == "invalid" {
    raise BadPath(path)
  }
  if kind == "ignore" {
    return
  }
  if self.entries.contains(path) {
    raise DuplicatePath(path)
  }
  self.entries[path] = parse_file(path, body, state)
}

///|
/// Add a relative path such as "Assets/Boat.mat". Supply the UTF-8 text
/// for metadata and serialized files, or an empty string for name-only
/// assets such as a PNG. Paths ignored by file_kind do not enter the index.
pub fn Snapshot::add(
  self : Snapshot,
  path : String,
  body : String,
) -> Unit raise SnapshotError {
  self.insert(path, body, "")
}

///|
/// Record an unreadable file instead of skipping its path. For example,
/// pass TextLimit when a host's size policy prevents reading an asset.
pub fn Snapshot::unreadable(
  self : Snapshot,
  path : String,
  reason : Unreadable,
) -> Unit raise SnapshotError {
  let state = match reason {
    Binary => "binary"
    TextLimit => "large"
    InvalidEncoding => "encoding"
  }
  self.insert(path, "", state)
}

///|
fn Snapshot::facts(
  self : Snapshot,
  label : String,
) -> Array[Fact] raise SnapshotError {
  if self.entries.is_empty() {
    raise EmptySnapshot(label)
  }
  self.entries.values().to_array()
}

///|
/// Inspect one snapshot or compare it against an earlier revision.
/// The same snapshot may be reused across several comparisons.
pub fn Snapshot::inspect(
  self : Snapshot,
  base? : Snapshot,
) -> Report raise SnapshotError {
  let next = self.facts("candidate")
  match base {
    Some(previous) => compare_rows(previous.facts("base"), next, true)
    None => compare_rows([], next, false)
  }
}

///|
/// Inspect a conflict-free merge and both parents against the same base.
/// The caller provides all four snapshots. This function has no host I/O.
/// Read merged.summary.errors for the full error count. When attribution
/// is incomplete, inspect the input coverage instead of assuming no losses.
pub fn preview_merge(
  base : Snapshot,
  left : Snapshot,
  right : Snapshot,
  merged : Snapshot,
) -> MergeReport raise SnapshotError {
  merge_rows(
    base.facts("base"),
    left.facts("left"),
    right.facts("right"),
    merged.facts("merged"),
  )
}
