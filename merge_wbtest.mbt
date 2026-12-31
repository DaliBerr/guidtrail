///|
fn texture_set(
  texture : String,
  use_it~ : Bool = false,
  source~ : String = "Boat.mat",
  padding~ : String = "",
) -> Array[Fact] {
  let rows = []
  put(rows, "Sea.png", texture)
  if use_it {
    put(rows, source, b_id, text=yaml("5", padding + link(a_id)))
    put(rows, "Dock.unity", c_id, text=yaml("1", link(b_id, file_id="5")))
  }
  rows
}

///|
test "opposite branches supply a new working pointer and a removed GUID" {
  let base = texture_set(a_id)
  let changed = texture_set("ffffffffffffffffffffffffffffffff")
  let added = texture_set(a_id, use_it=true)
  let combined = texture_set(
    "ffffffffffffffffffffffffffffffff",
    use_it=true,
    source="Ship.mat",
    padding="m_Name: Ship\n  ",
  )
  let r = merge_rows(base, added, changed, combined)
  assert_true(r.attribution_complete)
  assert_eq(r.left.errors, 0)
  assert_eq(r.right.errors, 0)
  assert_eq(r.right.warnings, 1)
  assert_eq(r.merged.summary.errors, 1)
  assert_eq(r.cross_count, 1)
  let proof = r.crossings[0]
  assert_eq(proof.reference_side, "left")
  assert_eq(proof.changed_side, "right")
  assert_eq(proof.source_guid, b_id)
  assert_eq(proof.reference.file, "Assets/Boat.mat")
  assert_eq(proof.reference.line, 3)
  assert_eq(proof.target, "Assets/Sea.png")
  assert_eq(proof.issue.file, "Assets/Ship.mat")
  assert_eq(proof.issue.line, 4)
  assert_eq(proof.issue.via[0].file, "Assets/Dock.unity")
  let reversed = merge_rows(base, changed, added, combined)
  assert_eq(reversed.cross_count, 1)
  assert_eq(reversed.crossings[0].reference_side, "right")
  assert_eq(reversed.crossings[0].changed_side, "left")
}

///|
test "an old break on a shifted or moved reference stays in the full report" {
  let base = texture_set(a_id, use_it=true)
  let a = texture_set(a_id, use_it=true, source="New.mat")
  let b = texture_set("ffffffffffffffffffffffffffffffff", use_it=true)
  let combined = texture_set(
    "ffffffffffffffffffffffffffffffff",
    use_it=true,
    source="New.mat",
    padding="m_Name: Name\n  ",
  )
  let r = merge_rows(base, a, b, combined)
  assert_eq(r.right.errors, 1)
  assert_eq(r.merged.summary.errors, 1)
  assert_eq(r.cross_count, 0)
  assert_eq(merge_rows(texture_set(a_id), a, b, combined).cross_count, 0)
}

///|
test "a move preserving its metadata and an outside pointer are not losses" {
  let base = texture_set(a_id)
  let moved = []
  let combined = []
  put(moved, "New.png", a_id)
  put(combined, "New.png", a_id)
  put(
    combined,
    "Boat.mat",
    b_id,
    text=yaml("5", link(a_id) + "\n  " + link(c_id)),
  )
  let r = merge_rows(base, texture_set(a_id, use_it=true), moved, combined)
  assert_eq(r.merged.summary.errors, 0)
  assert_eq(r.merged.summary.outside, 1)
  assert_eq(r.cross_count, 0)
}

///|
test "GUID loss requires evidence of the actual pointer, including its owner" {
  let incoming = []
  put(incoming, "Sea.png", a_id)
  put(incoming, "Boat.mat", b_id, text=yaml("8", link(a_id)))
  let other = texture_set("ffffffffffffffffffffffffffffffff")
  let combined = texture_set("ffffffffffffffffffffffffffffffff", use_it=true)
  let r = merge_rows(texture_set(a_id), incoming, other, combined)
  assert_eq(r.merged.summary.errors, 1)
  assert_eq(r.cross_count, 0)
}

///|
fn anchor_set(
  full : Bool,
  external_ref : Bool,
  local_ref : Bool,
) -> Array[Fact] {
  let rows = []
  let wanted = "9223372036854775806"
  let body = if local_ref {
    "ref: {fileID: " + wanted + "}"
  } else {
    "name: ok"
  }
  let extra = if full { "\n" + yaml(wanted, "name: old") } else { "" }
  let text = yaml("9223372036854775807", body) + extra
  put(rows, "Wheel.prefab", a_id, text~)
  if external_ref {
    put(rows, "Pit.unity", b_id, text=yaml("8", link(a_id, file_id=wanted)))
  }
  rows
}

///|
test "64-bit object and same-file references have distinct evidence" {
  let base = anchor_set(true, false, false)
  let changed = anchor_set(false, false, false)
  let added = anchor_set(true, true, true)
  let combined = anchor_set(false, true, true)
  let r = merge_rows(base, changed, added, combined)
  assert_eq(r.cross_count, 2)
  assert_eq(r.left.errors + r.right.errors, 0)
  assert_true(r.crossings.any(fn(c) { c.issue.code == "lost-object" }))
  assert_true(r.crossings.any(fn(c) { c.issue.code == "lost-local" }))
  for c in r.crossings {
    assert_eq(c.issue.file_id, "9223372036854775806")
    assert_eq(c.reference_side, "right")
    assert_eq(c.target, "Assets/Wheel.prefab")
  }
  let broken = anchor_set(false, true, true)
  let held = merge_rows(base, changed, broken, combined)
  assert_eq(held.right.errors, 2)
  assert_eq(held.cross_count, 0)
}

///|
test "incomplete inputs or ambiguous identities never prove a crossing" {
  let base = texture_set(a_id)
  let incoming = texture_set(a_id, use_it=true)
  let changed = texture_set("ffffffffffffffffffffffffffffffff")
  let combined = texture_set("ffffffffffffffffffffffffffffffff", use_it=true)
  let gap = texture_set(a_id)
  gap.push(parse_file("Assets/File.prefab", "", "binary"))
  put(gap, "Other.png", a_id)
  for
    r in [
      merge_rows(gap, incoming, changed, combined),
      merge_rows(base, gap, changed, combined),
      merge_rows(base, incoming, gap, combined),
      merge_rows(base, incoming, changed, gap),
    ] {
    assert_false(r.attribution_complete)
    assert_eq(r.cross_count, 0)
  }
  let unreadable = texture_set("ffffffffffffffffffffffffffffffff")
  unreadable.push(parse_file("Assets/Unseen.prefab", "", "large"))
  unreadable.push(parse_file("Assets/Unseen.prefab.meta", "guid: " + c_id, ""))
  let r = merge_rows(base, incoming, unreadable, combined)
  assert_eq(r.right.incomplete, 1)
  assert_false(r.attribution_complete)
  assert_eq(r.merged.summary.errors, 1)
}

///|
test "crossings are counted before both the finding and proof display caps" {
  let base = texture_set(a_id)
  let incoming = texture_set(a_id)
  let changed = texture_set("ffffffffffffffffffffffffffffffff")
  let combined = texture_set("ffffffffffffffffffffffffffffffff")
  let old_refs = Array::make(2001, link(a_id)).join("\n  ")
  let new_refs = Array::make(103, link(a_id)).join("\n  ")
  for x in [base, incoming, changed, combined] {
    put(x, "A.mat", c_id, text=yaml("6", old_refs))
  }
  for x in [incoming, combined] {
    put(x, "Zzz.mat", b_id, text=yaml("5", new_refs))
  }
  let r = merge_rows(base, incoming, changed, combined)
  assert_eq(r.right.errors, 2001)
  assert_eq(r.merged.summary.errors, 2104)
  assert_eq(r.merged.findings.length(), 2000)
  assert_eq(r.cross_count, 103)
  assert_eq(r.crossings.length(), 100)
  assert_eq(r.crossings[0].issue.file, "Assets/Zzz.mat")
  assert_eq(r.omitted, 3)
}

///|
test "the four-snapshot API refuses malformed or absent evidence" {
  let good = "[" + scan("Assets/Sea.png", "", "") + "]"
  assert_eq(
    audit_merge(good, good, good, "[]"),
    "{\"failure\":\"empty-input\"}",
  )
  assert_eq(
    audit_merge(good, good, "oops", good),
    "{\"failure\":\"invalid-facts\"}",
  )
  assert_true(
    audit_merge(good, good, good, good).contains("guidtrail/merge-v1"),
  )
}
