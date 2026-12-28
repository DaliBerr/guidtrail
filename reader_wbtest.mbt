///|
test "metadata reads the root declaration only and keeps nested pointers" {
  let m = parse_file(
    "Assets/b.png.meta",
    (
      #|fileFormatVersion: 2
      #|guid: 123456789012345678901234567890AB
      #|TextureImporter:
      #|  guid: 12345678901234567890123456789011
      #|  dep: {guid: abcdefabcdefabcdefabcdefabcdef12, fileID: 2800000, type: 3}
    ),
    "",
  )
  assert_eq(m.guid, "123456789012345678901234567890ab")
  assert_eq(m.links.length(), 1)
  assert_eq(m.links[0].line, 5)
  assert_eq(m.links[0].guid, "abcdefabcdefabcdefabcdefabcdef12")
}

///|
test "invalid, missing, repeated and all-zero declarations" {
  for
    s in [
      "guid: ab", "  guid: 01234567890123456789012345678901", "guid: 00000000000000000000000000000000",
      "guid: 11111111111111111111111111111111\nguid: 11111111111111111111111111111111",
    ] {
    assert_eq(parse_file("Assets/a.meta", s, "").status, "bad-meta")
  }
}

///|
test "BOM, CRLF, negative local anchor and a wrapped flow reference" {
  let s = "\u{FEFF}%YAML 1.1\r\n--- !u!114 &-9007199254740993 stripped\r\nMonoBehaviour:\r\n  m_Target: {fileID: 9007199254740995,\r\n   type: 2, guid: 11111111111111111111111111111111}\r\n"
  let f = parse_file("Assets/test.prefab", s, "")
  assert_eq(f.status, "")
  assert_eq(f.links[0].owner, "-9007199254740993")
  assert_eq(f.links[0].file_id, "9007199254740995")
  assert_eq(f.links[0].line, 4)
}

///|
test "skip comments, quoted prose, literal blocks, nulls and scalar substrings" {
  let s =
    #|%YAML 1.1
    #|--- !u!114 &115
    #|Unit:
    #|  a: "quoted {fileID: 4} #"
    #|  b: 'quoted {fileID: 9}'
    #|  c: 1 # {fileID: 43}
    #|  d: >-
    #|    {fileID: 41}
    #|  e: |
    #|    hello
    #|    {fileID: 42}
    #|  f: {fileID: 0}
    #|  g: not a real {fileID: 47}
    #|  h: {fileID: 3, guid: 00000000000000000000000000000000}
    #|  i: {fileID: 6}
    #|  j: {x: 2, y: 30}
  let f = parse_file("Assets/a.unity", s, "")
  assert_eq(f.status, "")
  assert_eq(f.links.length(), 1)
  assert_eq(f.links[0].line, 15)
  assert_eq(f.links[0].file_id, "6")
  assert_eq(f.links[0].guid, "")
}

///|
test "inner flow pointers, array values and several objects" {
  let f = parse_file(
    "Assets/b.mat",
    (
      #|--- !u!21 &2100000
      #|m_K: {blob: {fileID: 1}, u: 3}
      #|m_X: [{fileID: 2}, {fileID: 3}]
      #|--- !u!43 &4300000
      #|  - {fileID: -4}
    ),
    "",
  )
  assert_eq(f.links.length(), 4)
  assert_eq(f.anchors.length(), 2)
  assert_eq(f.links[3].owner, "4300000")
  assert_eq(f.links[3].file_id, "-4")
}

///|
test "ambiguous maps, conflicts and binary coverage are explicit" {
  for
    s in [
      "{fileID: 3, fileID: 4}", "{fileID: 5, guid: abc}", "{fileID: 1", "{fileID: 9, value: 3}",
    ] {
    let f = parse_file("Assets/b.mat", "--- !u!21 &1\np: " + s, "")
    assert_eq(f.status, "partial")
    assert_eq(f.links.length(), 0)
  }
  assert_eq(
    parse_file(
      "Assets/f.asset", "--- !u!1 &2\n<<<<<<< local\n=======\n>>>>>>> remote", "",
    ).status,
    "conflict",
  )
  assert_eq(parse_file("Assets/f.asset", "abc\u{0}def", "").status, "binary")
  assert_eq(
    parse_file(
      "Assets/f.asset", "version https://git-lfs.github.com/spec/v1\noid ...", "",
    ).status,
    "lfs",
  )
  assert_eq(
    parse_file("Assets/f.asset", "plain text", "").status,
    "unsupported",
  )
}

///|
test "host boundary transmits facts and never arbitrary line content" {
  let wire = scan(
    "Assets/a.mat", "--- !u!1 &1\nfoo: private_message\nb: {fileID: 2}", "",
  )
  assert_false(wire.contains("private_message"))
  let x : Fact = @json.from_json(@json.parse(wire))
  assert_eq(x.links[0].file_id, "2")
  assert_eq(x.path, "Assets/a.mat")
}
