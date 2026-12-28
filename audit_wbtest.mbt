///|
let a_id = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"

///|
let b_id = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"

///|
let c_id = "cccccccccccccccccccccccccccccccc"

///|
fn put(
  rows : Array[Fact],
  file : String,
  id : String,
  text~ : String = "",
) -> Unit {
  let name = "Assets/" + file
  rows.push(parse_file(name, text, ""))
  rows.push(parse_file(name + ".meta", "guid: " + id, ""))
}

///|
fn yaml(id : String, body : String) -> String {
  "--- !u!114 &" + id + "\nUnit:\n  " + body
}

///|
fn link(id : String, file_id~ : String = "12") -> String {
  "m_Ref: {fileID: " + file_id + ", guid: " + id + ", type: 2}"
}

///|
fn contains(report : Report, code : String) -> Bool {
  report.findings.any(fn(e) { e.code == code })
}

///|
test "an asset move with its metadata is preserved" {
  let before = []
  let after = []
  put(before, "Audio/rain.wav", a_id)
  put(after, "Audio/Evening.wav", a_id)
  put(after, "Menu.unity", b_id, text=yaml("3", link(a_id)))
  let r = compare_rows(before, after, true)
  assert_eq(r.summary.errors, 0)
  assert_eq(r.summary.warnings, 0)
  assert_eq(r.summary.notes, 1)
  assert_true(contains(r, "moved"))
  assert_eq(r.summary.in_scope, 1)
  assert_eq(r.summary.checked_ids, 0)
}

///|
test "a replacement GUID leaves an old pointer with a trace back to its scene" {
  let old = []
  let fresh = []
  put(old, "ocean.png", a_id)
  put(fresh, "ocean.png", "dddddddddddddddddddddddddddddddd")
  put(fresh, "boat.mat", b_id, text=yaml("12", link(a_id)))
  put(fresh, "ship.prefab", c_id, text=yaml("12", link(b_id)))
  put(
    fresh,
    "port.unity",
    "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    text=yaml("8", link(c_id)),
  )
  let r = compare_rows(old, fresh, true)
  assert_true(contains(r, "replaced-guid"))
  assert_eq(r.summary.errors, 1)
  let e = r.findings[0]
  assert_eq(e.code, "lost-guid")
  assert_eq(e.file, "Assets/boat.mat")
  assert_eq(e.line, 3)
  assert_eq(e.previous, "Assets/ocean.png")
  assert_eq(e.via.length(), 2)
  assert_eq(e.via[0].file, "Assets/ship.prefab")
  assert_eq(e.via[1].file, "Assets/port.unity")
}

///|
test "unknown package reference cannot establish loss" {
  let rows = []
  put(rows, "map.unity", a_id, text=yaml("1", link(b_id) + "\n  " + link(b_id)))
  let r = compare_rows([], rows, false)
  assert_eq(r.summary.errors, 0)
  assert_eq(r.summary.outside, 2)
  assert_eq(r.summary.outside_groups, 1)
  assert_eq(r.unknown[0].uses, 2)
  assert_eq(r.unknown[0].site.line, 3)
}

///|
test "duplicate identity is ambiguous, not evidence that the file is absent" {
  let rows = []
  put(rows, "1.cs", a_id)
  put(rows, "2.cs", a_id)
  put(rows, "map.unity", b_id, text=yaml("1", link(a_id)))
  let r = compare_rows([], rows, false)
  assert_eq(r.summary.errors, 2)
  assert_true(contains(r, "ambiguous-ref"))
  assert_true(contains(r, "duplicate-guid"))
  assert_false(contains(r, "lost-guid"))
}

///|
test "two adjacent 64-bit anchors are different across a GUID-preserving move" {
  let old = []
  let fresh = []
  put(old, "old.asset", a_id, text=yaml("9007199254740993", ""))
  put(fresh, "new.asset", a_id, text=yaml("9007199254740992", ""))
  put(
    fresh,
    "ref.unity",
    b_id,
    text=yaml("1", link(a_id, file_id="9007199254740993")),
  )
  let r = compare_rows(old, fresh, true)
  assert_eq(r.findings[0].code, "lost-object")
  assert_eq(r.findings[0].file_id, "9007199254740993")
  assert_eq(r.findings[0].previous, "Assets/old.asset")
  assert_eq(r.findings[0].related[0], "Assets/new.asset")
}

///|
test "local references use the enclosing asset's stable identity" {
  let old = []
  let fresh = []
  put(old, "a.prefab", a_id, text=yaml("12", "") + "\n" + yaml("-14", ""))
  put(fresh, "b.prefab", a_id, text=yaml("12", "ref: {fileID: -14}"))
  let r = compare_rows(old, fresh, true)
  assert_true(contains(r, "lost-local"))
  assert_eq(r.findings[0].owner, "12")
  assert_false(contains(compare_rows([], fresh, false), "lost-local"))
}

///|
test "an incomplete header set cannot prove object loss" {
  let old = []
  let fresh = []
  put(old, "x.asset", a_id, text=yaml("12", ""))
  put(fresh, "x.asset", a_id, text=yaml("13", "a: {fileID:"))
  put(fresh, "ref.unity", b_id, text=yaml("1", link(a_id)))
  let r = compare_rows(old, fresh, true)
  assert_eq(r.summary.incomplete, 1)
  assert_true(contains(r, "coverage"))
  assert_false(contains(r, "lost-object"))
}

///|
test "unreadable metadata weakens evidence for an absent GUID" {
  let old = []
  let fresh = []
  put(old, "t.png", a_id)
  put(fresh, "t.png", "broken")
  put(fresh, "r.mat", b_id, text=yaml("4", link(a_id)))
  let r = compare_rows(old, fresh, true)
  assert_true(contains(r, "bad-meta"))
  assert_true(contains(r, "uncertain-loss"))
  assert_false(contains(r, "lost-guid"))
}

///|
test "empty folders survive version control, isolated file metadata does not" {
  let rows = [
    parse_file("Assets/Sub.meta", "guid: " + a_id + "\nfolderAsset: yes", ""),
    parse_file("Assets/lost.cs.meta", "guid: " + b_id, ""),
    parse_file("Assets/empty.anim", "", "large"),
  ]
  let r = compare_rows([], rows, false)
  assert_eq(r.summary.metadata, 1)
  assert_true(contains(r, "orphan-meta"))
  assert_true(contains(r, "missing-meta"))
  assert_true(contains(r, "coverage"))
}

///|
test "case-only rename and case collision are distinct" {
  let old = []
  let fresh = []
  put(old, "Test.txt", a_id)
  put(fresh, "test.txt", a_id)
  assert_true(contains(compare_rows(old, fresh, true), "case-move"))
  put(fresh, "Test.TXT", b_id)
  assert_true(contains(compare_rows(old, fresh, true), "path-collision"))
}

///|
test "cycles terminate, shortest scene wins, report order ignores file order" {
  let old = []
  let after = []
  let scene = "dddddddddddddddddddddddddddddddd"
  put(old, "v.png", a_id)
  put(after, "a.asset", b_id, text=yaml("12", link(a_id) + "\n  " + link(c_id)))
  put(after, "b.asset", c_id, text=yaml("12", link(b_id)))
  put(after, "North.unity", scene, text=yaml("20", link(c_id)))
  put(
    after,
    "East.unity",
    "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    text=yaml("9", link(b_id)),
  )
  let r = compare_rows(old, after, true)
  assert_eq(r.findings[0].via.length(), 1)
  assert_eq(r.findings[0].via[0].file, "Assets/East.unity")
  let reversed = compare_rows(old, after.rev(), true)
  assert_eq(@json.to_json(r).stringify(), @json.to_json(reversed).stringify())
}

///|
test "invalid JSON, empty inputs and mismatched facts fail closed" {
  assert_true(audit("", "").contains("invalid-facts"))
  assert_true(audit("", "[]").contains("empty-input"))
  assert_true(audit("[]", "[]").contains("empty-input"))
  let s = scan("Assets/a.png", "", "").replace(old="png", new="meta")
  assert_true(audit("", "[" + s + "]").contains("invalid-facts"))
}
