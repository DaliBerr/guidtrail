///|
test "signed object IDs are exact, even when JS numbers would collide" {
  assert_true(decimal("-9223372036854775808") == Some("-9223372036854775808"))
  assert_true(decimal("9223372036854775808") == None)
  assert_true(decimal("-09007199254740993") == Some("-9007199254740993"))
  assert_true(decimal("00") == Some("0"))
  assert_true(decimal("1.0") == None)
  assert_true(decimal("-") == None)
}

///|
test "GUID is an exact hex identifier" {
  assert_true(
    normalize_guid("ABCD1234567890123456789012345678") ==
    Some("abcd1234567890123456789012345678"),
  )
  assert_true(normalize_guid("xxxx1234567890123456789012345678") == None)
  assert_true(normalize_guid("ab") == None)
}

///|
test "path policy separates payloads and ignored content" {
  for
    (p, expected) in [
      ("Assets/file.png", "name"),
      ("Assets/file.png.meta", "meta"),
      ("Assets/房间🏕.unity", "yaml"),
      ("Assets/.hidden/x.mat", "ignore"),
      ("Assets/temp~/x.meta", "ignore"),
      ("Assets/stale.tmp.meta", "ignore"),
      ("Assets/pkg.bundle/inside.cs", "ignore"),
      ("Assets/StreamingAssets/.notes", "name"),
      ("Assets/../Packages/test.cs", "invalid"),
      ("Assets/sub\\name", "invalid"),
      ("/Assets/ui.prefab", "invalid"),
    ] {
    assert_eq(file_kind(p), expected)
  }
}
