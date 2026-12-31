///|
/// Exercise the published surface from outside the package. No private
/// scanner types or test fixtures are available to these consumers.
fn branch(
  target : String,
  use_it~ : Bool,
) -> @guidtrail.Snapshot raise @guidtrail.SnapshotError {
  let s = @guidtrail.Snapshot::new()
  s.add("Assets/Sea.png", "")
  s.add("Assets/Sea.png.meta", "guid: " + target)
  if use_it {
    s.add(
      "Assets/Lens.mat", "--- !u!21 &3\nLens:\n  texture: {fileID: 1, guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa, type: 3}",
    )
    s.add("Assets/Lens.mat.meta", "guid: cccccccccccccccccccccccccccccccc")
  }
  s
}

///|
test "typed snapshot consumers can inspect and preview without JSON" {
  let old = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  let new_id = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  let base = branch(old, use_it=false)
  let left = branch(old, use_it=true)
  let right = branch(new_id, use_it=false)
  let changed = branch(new_id, use_it=true)
  let result = @guidtrail.preview_merge(base, left, right, changed)
  assert_eq(result.left.errors + result.right.errors, 0)
  assert_eq(result.merged.summary.errors, 1)
  assert_eq(result.cross_count, 1)
  assert_eq(result.crossings[0].issue.line, 3)
  assert_eq(result.crossings[0].reference_side, "left")
  assert_eq(result.crossings[0].target, "Assets/Sea.png")
  assert_eq(changed.inspect(base~).summary.errors, 1)
  assert_eq(changed.inspect().summary.outside, 1)
  assert_eq(left.inspect(base~).summary.in_scope, 1)
  // Reusing the same snapshot in multiple roles must not consume any rows.
  let fixed = @guidtrail.preview_merge(base, left, base, left)
  assert_eq(fixed.cross_count, 0)
  assert_eq(fixed.merged.summary.errors, 0)
  assert_eq(result.merged.summary.errors, 1)
}

///|
test "invalid paths, ignored files and duplicates do not overwrite a revision" {
  let s = @guidtrail.Snapshot::new()
  s.add("Assets/.hidden.png", "")
  assert_true(
    (Ok(s.inspect()) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("candidate")),
  )
  assert_true(
    (Ok(s.add("Assets/../secret", "")) catch { e => Err(e) })
    is Err(@guidtrail.BadPath(_)),
  )
  s.add("Assets/A.png", "")
  s.add("Assets/A.png.meta", "guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
  assert_true(
    (Ok(s.add("Assets/A.png.meta", "guid: bad")) catch { e => Err(e) })
    is Err(@guidtrail.DuplicatePath(_)),
  )
  assert_eq(s.inspect().summary.metadata, 1)
  assert_eq(s.inspect().summary.errors, 0)
}

///|
test "every missing revision is named in the typed error" {
  let s = branch("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", use_it=false)
  let empty = @guidtrail.Snapshot::new()
  assert_true(
    (Ok(s.inspect(base=empty)) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("base")),
  )
  assert_true(
    (Ok(@guidtrail.preview_merge(empty, s, s, s)) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("base")),
  )
  assert_true(
    (Ok(@guidtrail.preview_merge(s, empty, s, s)) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("left")),
  )
  assert_true(
    (Ok(@guidtrail.preview_merge(s, s, empty, s)) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("right")),
  )
  assert_true(
    (Ok(@guidtrail.preview_merge(s, s, s, empty)) catch { e => Err(e) })
    is Err(@guidtrail.EmptySnapshot("merged")),
  )
}

///|
test "missing input data cannot masquerade as confirmed removal" {
  let a = branch("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", use_it=true)
  for
    why in [@guidtrail.Binary, @guidtrail.TextLimit, @guidtrail.InvalidEncoding] {
    let b = @guidtrail.Snapshot::new()
    b.add("Assets/Sea.png", "")
    b.unreadable("Assets/Sea.png.meta", why)
    b.add(
      "Assets/Lens.mat", "--- !u!21 &3\nLens:\n  texture: {fileID: 1, guid: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa, type: 3}",
    )
    b.add("Assets/Lens.mat.meta", "guid: cccccccccccccccccccccccccccccccc")
    let report = @guidtrail.preview_merge(a, a, b, b)
    assert_false(report.attribution_complete)
    assert_eq(report.cross_count, 0)
    assert_eq(report.right.incomplete, 1)
    assert_eq(report.merged.summary.errors, 0)
    assert_true(
      report.merged.findings.any(fn(item) { item.code == "uncertain-loss" }),
    )
  }
}
