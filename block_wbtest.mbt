///|
test "indented fields preserve the fileID line, order, owner, and Int64 precision" {
  let f = parse_file(
    "Assets/Moor.prefab",
    (
      #|--- !u!114 &-9007199254740993
      #|MonoBehaviour:
      #|  m_Material: # serialized reference
      #|    guid: ABCDEFABCDEFABCDEFABCDEFABCDEF12
      #|    # keep the association across a comment
      #|    fileID: 9007199254740995  # do not round
      #|    type: 2
      #|  m_Inline: {fileID: -24}
      #|  m_Optional:
      #|    fileID: 0
      #|--- !u!1 &42
      #|GameObject:
      #|  m_Local:
      #|    fileID: -9223372036854775808
    ),
    "",
  )
  assert_eq(f.status, "")
  assert_eq(f.links.length(), 3)
  assert_eq(f.links[0].owner, "-9007199254740993")
  assert_eq(f.links[0].line, 6)
  assert_eq(f.links[0].guid, "abcdefabcdefabcdefabcdefabcdef12")
  assert_eq(f.links[0].file_id, "9007199254740995")
  assert_eq(f.links[1].file_id, "-24")
  assert_eq(f.links[2].owner, "42")
  assert_eq(f.links[2].line, 14)
  assert_eq(f.links[2].file_id, "-9223372036854775808")
}

///|
test "block list items end at siblings, even with no extra indentation" {
  let s =
    #|--- !u!1 &1
    #|Unit:
    #|  refs:
    #|  - guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
    #|    fileID: 2
    #|  - fileID: 3
    #|    type: 2
    #|    guid: bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    #|  - fileID: 4
    #|  - target:
    #|      fileID: 5
    #|      guid: cccccccccccccccccccccccccccccccc
    #|  -
    #|    fileID: 6
    #|  unused:
    #|    guid: dddddddddddddddddddddddddddddddd
    #|  end: {fileID: 7}
  let f = parse_file("Assets/b.asset", s, "")
  assert_eq(f.status, "")
  assert_eq(f.links.length(), 6)
  assert_eq(f.links[0].line, 5)
  assert_eq(f.links[0].guid, a_id)
  assert_eq(f.links[1].line, 6)
  assert_eq(f.links[1].guid, b_id)
  assert_eq(f.links[2].guid, "")
  assert_eq(f.links[3].guid, c_id)
  assert_eq(f.links[4].file_id, "6")
  assert_eq(f.links[5].line, 17)
}

///|
test "do not turn prose or unrelated importer fields into block references" {
  let text =
    #|fileFormatVersion: 2
    #|guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
    #|TextureImporter:
    #|  note: |
    #|    fileID: 88
    #|    guid: bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    #|  multiline: "a quoted note
    #|    fileID: 91
    #|    ends here"
    #|  # fileID: 92
    #|  type: picture
    #|  binding:
    #|    fileID: 1
    #|    guid: cccccccccccccccccccccccccccccccc
  let f = parse_file("Assets/photo.png.meta", text, "")
  assert_eq(f.guid, a_id)
  assert_eq(f.status, "")
  assert_eq(f.links.length(), 1)
  assert_eq(f.links[0].line, 13)
  assert_eq(f.links[0].guid, c_id)
}

///|
test "incomplete block mappings warn without asserting a false target" {
  for
    body in [
      "fileID: 2\n    fileID: 3", "fileID: 3\n    guid: not-a-guid", "fileID: 4\n    type: 2\n    guid: \n    type: 3",
      "fileID: 5\n    note: noisy", "note: noisy\n    fileID: 6", "fileID: 7\n      guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "fileID: 9223372036854775808", "fileID: 8, guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "fileID: 9\n    type: 9223372036854775808",
    ] {
    let f = parse_file(
      "Assets/a.prefab",
      "--- !u!1 &10\nRoot:\n  m_Item:\n    " + body,
      "",
    )
    assert_eq(f.status, "partial")
    assert_eq(f.links.length(), 0)
  }
}

///|
test "block and flow references agree on the report and the broken scene" {
  let old = []
  put(old, "map.png", a_id)
  let after = []
  put(after, "map.png", b_id)
  put(
    after,
    "Port.unity",
    c_id,
    text=yaml(
      "1",
      "m_Texture:\n    fileID: 2800000\n    guid: " + a_id + "\n    type: 3",
    ),
  )
  let f = compare_rows(old, after, true)
  assert_eq(f.summary.errors, 1)
  assert_true(contains(f, "lost-guid"))
  assert_eq(f.findings[0].line, 4)
  assert_eq(f.findings[0].file, "Assets/Port.unity")
  assert_eq(f.findings[0].previous, "Assets/map.png")
}
