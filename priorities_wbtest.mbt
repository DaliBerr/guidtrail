///|
test "many consumers of a missing asset are one check across all scenes" {
  let past = []
  let current = []
  put(past, "foam.png", a_id)
  put(
    current,
    "a.mat",
    b_id,
    text=yaml(
      "12",
      link(a_id) + "\n  " + link(a_id, file_id="22") + "\n  " + link(c_id),
    ),
  )
  put(current, "b.mat", c_id, text=yaml("12", link(a_id) + "\n  " + link(b_id)))
  for k in ["1", "2", "3", "4", "5"] {
    put(
      current,
      k + ".unity",
      k + "ccccccccccccccccccccccccccccccc",
      text=yaml("1", link(b_id) + "\n  " + link(c_id) + "\n  " + link(b_id)),
    )
  }
  put(
    current,
    "unused.unity",
    "60000000000000000000000000000000",
    text=yaml("1", ""),
  )
  let r = compare_rows(past, current, true)
  assert_eq(r.summary.errors, 3)
  assert_eq(r.summary.group_count, 1)
  let check = r.checks[0]
  assert_eq(check.target, "Assets/foam.png")
  assert_eq(check.file_id, "")
  assert_eq(check.affected_files, 2)
  assert_eq(check.reports, 3)
  assert_eq(check.scene_count, 5)
  assert_eq(check.scenes.length(), 4)
  assert_eq(check.scenes[0], "Assets/1.unity")
  assert_eq(check.scenes[3], "Assets/4.unity")
  assert_eq(check.sample.file, "Assets/a.mat")
  assert_eq(check.sample.line, 3)
  assert_eq(
    @json.to_json(r).stringify(),
    @json.to_json(compare_rows(past, current.rev(), true)).stringify(),
  )
}

///|
test "one collision includes all ambiguous consumers without inventing scene edges" {
  let current = []
  put(current, "origin.obj", a_id)
  put(current, "copy.obj", a_id)
  put(current, "a.unity", b_id, text=yaml("12", link(a_id)))
  put(current, "later.unity", c_id, text=yaml("12", link(a_id)))
  let r = compare_rows([], current, false)
  assert_eq(r.summary.group_count, 1)
  assert_eq(r.checks[0].code, "duplicate-guid")
  assert_eq(r.checks[0].guid, a_id)
  assert_eq(r.checks[0].reports, 3)
  assert_eq(r.checks[0].scene_count, 2)
  assert_eq(r.checks[0].sample.line, 3)
}

///|
test "do not collapse equal numeric subobject IDs on different assets" {
  let old = []
  let current = []
  put(old, "one.asset", a_id, text=yaml("12", "") + "\n" + yaml("13", ""))
  put(old, "two.asset", b_id, text=yaml("12", ""))
  put(current, "one.asset", a_id, text=yaml("10", ""))
  put(current, "other.asset", b_id, text=yaml("11", ""))
  put(
    current,
    "use.unity",
    c_id,
    text=yaml(
      "1",
      link(a_id) + "\n  " + link(b_id) + "\n  " + link(a_id, file_id="13"),
    ),
  )
  let r = compare_rows(old, current, true)
  assert_eq(r.summary.group_count, 3)
  assert_eq(r.checks.length(), 3)
  assert_true(
    r.checks.every(fn(g) { g.code == "lost-object" && g.scene_count == 1 }),
  )
  assert_true(
    r.checks.any(fn(g) { g.target == "Assets/other.asset" && g.guid == b_id }),
  )
}

///|
test "the same local object index in two prefabs is two local checks" {
  let old = []
  let current = []
  for (name, id) in [("a.prefab", a_id), ("b.prefab", b_id)] {
    put(old, name, id, text=yaml("12", "") + "\n" + yaml("13", ""))
    put(current, name, id, text=yaml("12", "v: {fileID: 13}"))
  }
  let r = compare_rows(old, current, true)
  assert_eq(r.summary.group_count, 2)
  assert_true(
    r.checks.every(fn(g) { g.code == "lost-local" && g.file_id == "13" }),
  )
}

///|
test "priorities include errors beyond 2000, cap displayed groups, ignore warnings" {
  let old = []
  let current = []
  put(old, "lost.png", a_id)
  let text = StringBuilder()
  for _ in 0..<2005 {
    text.write_string("  " + link(a_id) + "\n")
  }
  put(current, "scene.unity", b_id, text=yaml("1", text.to_string()))
  for j in 0..<15 {
    current.push(parse_file("Assets/f" + j.to_string() + ".png", "", ""))
  }
  current.push(parse_file("Assets/lone.meta", "guid: " + c_id, ""))
  let r = compare_rows(old, current, true)
  assert_eq(r.summary.errors, 2020)
  assert_eq(r.summary.warnings, 1)
  assert_eq(r.summary.omitted, 21)
  assert_eq(r.summary.group_count, 16)
  assert_eq(r.checks.length(), 10)
  assert_eq(r.checks[0].reports, 2005)
  assert_eq(r.checks[0].affected_files, 1)
  assert_eq(r.checks[0].scene_count, 1)
  assert_true(r.checks[1].code == "missing-meta")
}

///|
test "unknown package links and clean moves never create blocking groups" {
  let old = []
  let current = []
  put(old, "icon.png", a_id)
  put(current, "name.png", a_id)
  put(current, "use.unity", b_id, text=yaml("1", link(c_id)))
  let r = compare_rows(old, current, true)
  assert_eq(r.summary.group_count, 0)
  assert_eq(r.checks.length(), 0)
  assert_eq(r.summary.outside, 1)
  assert_eq(r.summary.notes, 1)
}
