///|
#derive(ToJson)
pub struct Summary {
  assets : Int32
  metadata : Int32
  objects : Int32
  links : Int32
  in_scope : Int32
  checked_ids : Int32
  outside : Int32
  outside_groups : Int32
  ignored : Int32
  incomplete : Int32
  baseline_incomplete : Int32
  errors : Int32
  warnings : Int32
  notes : Int32
  omitted : Int32
  group_count : Int32
}

///|
#derive(ToJson)
pub struct Report {
  schema : String
  compared : Bool
  summary : Summary
  findings : Array[Event]
  unknown : Array[Outside]
  checks : Array[Check]
}

///|
fn priority(level : String) -> Int32 {
  match level {
    "error" => 0
    "warning" => 1
    _ => 2
  }
}

///|
fn compare_rows(
  old : Array[Fact],
  next : Array[Fact],
  compared : Bool,
) -> Report {
  let scratch : Array[Event] = []
  let before = catalog(if compared { old } else { [] }, scratch)
  let review = inspect_against(before, next, compared)
  finish_review(before, review, compared)
}

///|
/// Keep all diagnostics until branch attribution and error grouping finish.
priv struct Review {
  scope : Catalog
  graph : Graph
  events : Array[Event]
}

///|
fn inspect_against(
  before : Catalog,
  next : Array[Fact],
  compared : Bool,
) -> Review {
  let events : Array[Event] = []
  let after = catalog(next, events)
  if compared {
    changes(before, after, events)
    if before.incomplete > 0 {
      events.push(
        event(
          "warning",
          "baseline-gap",
          "Assets",
          detail=before.incomplete.to_string(),
        ),
      )
    }
  }
  let graph = connect(before, after, events)
  { scope: after, graph, events, }
}

///|
fn finish_review(before : Catalog, review : Review, compared : Bool) -> Report {
  let { scope: after, graph, events, } = review
  let mut errors = 0
  let mut warnings = 0
  let mut notes = 0
  for e in events {
    match e.level {
      "error" => errors += 1
      "warning" => warnings += 1
      _ => notes += 1
    }
  }
  events.sort_by(fn(a, b) {
    (priority(a.level), a.file, a.line, a.code, a.guid, a.file_id).compare(
      (priority(b.level), b.file, b.line, b.code, b.guid, b.file_id),
    )
  })
  let (group_count, checks) = priorities(after, graph, events)
  let findings : Array[Event] = []
  for e in events {
    if findings.length() >= 2000 {
      break
    }
    findings.push(e)
  }
  trace_scenes(after, graph, findings)
  let mut object_count = 0
  for _, o in after.objects {
    object_count += o.length()
  }
  let stats : Summary = {
    assets: after.asset_count,
    metadata: after.by_path.length(),
    objects: object_count,
    links: graph.pointers,
    in_scope: graph.in_scope,
    checked_ids: graph.checked_ids,
    outside: graph.out_of_scope,
    outside_groups: graph.outside.length(),
    ignored: after.ignored,
    incomplete: after.incomplete,
    baseline_incomplete: before.incomplete,
    errors,
    warnings,
    notes,
    omitted: events.length() - findings.length(),
    group_count,
  }
  let outside = graph.outside.values().to_array()
  outside.sort_by(fn(a, b) {
    if a.uses != b.uses {
      b.uses.compare(a.uses)
    } else {
      a.guid.compare(b.guid)
    }
  })
  let unknown : Array[Outside] = []
  for o in outside {
    if unknown.length() >= 25 {
      break
    }
    unknown.push(o)
  }
  {
    schema: "guidtrail/v1",
    compared,
    summary: stats,
    findings,
    unknown,
    checks,
  }
}

///|
fn decode_rows(input : String) -> Array[Fact] raise {
  let rows : Array[Fact] = @json.from_json(
    @json.parse(input, reject_duplicate_keys=true),
  )
  for f in rows {
    if f.kind != file_kind(f.path) ||
      (
        f.guid != "" &&
        (f.kind != "meta" || normalize_guid(f.guid) != Some(f.guid))
      ) {
      fail("Unexpected fact shape")
    }
    for x in f.links {
      if decimal(x.file_id) != Some(x.file_id) ||
        x.line < 1 ||
        (x.guid != "" && normalize_guid(x.guid) != Some(x.guid)) {
        fail("Unexpected pointer")
      }
    }
  }
  rows
}

///|
/// Compare two arrays of facts returned by scan. An empty first argument
/// means a single snapshot. Failure is distinct from an empty report.
#export_name("audit")
pub fn audit(baseline : String, candidate : String) -> String {
  let output = try {
    let compared = baseline != ""
    let before = if compared { decode_rows(baseline) } else { [] }
    let after = decode_rows(candidate)
    if after.is_empty() || (compared && before.is_empty()) {
      return "{\"failure\":\"empty-input\"}"
    }
    compare_rows(before, after, compared)
  } catch {
    _ => return "{\"failure\":\"invalid-facts\"}"
  }
  @json.to_json(output).stringify()
}
