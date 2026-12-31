///|
/// A binding survives a rename, a change in line number and YAML reformatting.
/// The file and its sidecar can both contain pointers. Keep them distinct.
#derive(Eq, Hash)
priv struct Binding {
  source : String
  metadata : Bool
  owner : String
  guid : String
  file_id : String
}

///|
#derive(ToJson)
pub struct BranchSummary {
  errors : Int32
  warnings : Int32
  incomplete : Int32
  outside : Int32
}

///|
#derive(ToJson)
pub struct Crossing {
  reference_side : String
  changed_side : String
  source_guid : String
  reference : Site
  target : String
  issue : Event
}

///|
#derive(ToJson)
pub struct MergeReport {
  schema : String
  left : BranchSummary
  right : BranchSummary
  merged : Report
  attribution_complete : Bool
  cross_count : Int32
  crossings : Array[Crossing]
  omitted : Int32
}

///|
fn branch_summary(review : Review) -> BranchSummary {
  let mut errors = 0
  let mut warnings = 0
  for e in review.events {
    if e.level == "error" {
      errors += 1
    } else if e.level == "warning" {
      warnings += 1
    }
  }
  {
    errors,
    warnings,
    incomplete: review.scope.incomplete,
    outside: review.graph.out_of_scope,
  }
}

///|
/// Never infer the absence of a link from an incomplete snapshot. A missing
/// sidecar can hide a source identity even when every text file is readable.
fn evidence_complete(scope : Catalog, issues : Array[Event]) -> Bool {
  !scope.meta_gap &&
  scope.incomplete == 0 &&
  !issues.any(fn(e) {
    match e.code {
      "missing-meta"
      | "orphan-meta"
      | "folder-mismatch"
      | "path-collision"
      | "duplicate-guid"
      | "invalid-input" => true
      _ => false
    }
  })
}

///|
fn source_guid(scope : Catalog, path : String) -> String? {
  let asset = stem(path)
  guard scope.by_path.get(asset) is Some(id) else { return None }
  if scope.solo(id) == Some(asset) {
    Some(id)
  } else {
    None
  }
}

///|
/// Only materialize lookups for the candidate losses, never a Cartesian
/// product of references. Repeated bindings keep the first supporting line.
fn supporting_sites(
  scope : Catalog,
  wanted : Map[Binding, Bool],
) -> Map[Binding, Site] {
  let hits : Map[Binding, Site] = Map([])
  if wanted.is_empty() {
    return hits
  }
  for f in scope.entries {
    if f.links.is_empty() {
      continue
    }
    guard source_guid(scope, f.path) is Some(source) else { continue }
    for link in f.links {
      let key : Binding = {
        source,
        metadata: f.kind == "meta",
        owner: link.owner,
        guid: link.guid,
        file_id: link.file_id,
      }
      if wanted.contains(key) && !hits.contains(key) {
        hits[key] = { file: f.path, line: link.line, }
      }
    }
  }
  hits
}

///|
priv enum TargetEvidence {
  Present(String)
  Absent
  Unknown
}

///|
/// GUID loss needs a unique asset. An object loss additionally needs text
/// anchors on *both* parents. An opaque file cannot prove a missing fileID.
fn target_evidence(
  scope : Catalog,
  binding : Binding,
  code : String,
) -> TargetEvidence {
  let id = if code == "lost-local" { binding.source } else { binding.guid }
  guard scope.solo(id) is Some(path) else {
    if code == "lost-guid" && !scope.by_guid.contains(id) && !scope.meta_gap {
      return Absent
    }
    return Unknown
  }
  if code == "lost-guid" {
    return Present(path)
  }
  guard scope.objects.get(path) is Some(ids) else { return Unknown }
  if ids.contains(binding.file_id) {
    Present(path)
  } else {
    Absent
  }
}

///|
/// An isolated working reference and an isolated removal must come from
/// opposite parents. A pre-existing broken reference on a renamed file is
/// still an error in the normal report, but never a proven crossing.
fn attribute_losses(
  base : Catalog,
  left : Catalog,
  right : Catalog,
  result : Review,
) -> (Int32, Array[Crossing]) {
  let wanted : Map[Binding, Bool] = Map([])
  let losses : Array[(Binding, Event)] = []
  for e in result.events {
    if e.level != "error" ||
      !(e.code == "lost-guid" ||
      e.code == "lost-object" ||
      e.code == "lost-local") {
      continue
    }
    guard source_guid(result.scope, e.file) is Some(source) else { continue }
    let key : Binding = {
      source,
      metadata: e.file.has_suffix(".meta"),
      owner: e.owner,
      guid: e.guid,
      file_id: e.file_id,
    }
    wanted[key] = true
    losses.push((key, e))
  }
  let original = supporting_sites(base, wanted)
  let a = supporting_sites(left, wanted)
  let b = supporting_sites(right, wanted)
  let crossings : Array[Crossing] = []
  let mut total = 0
  for pair in losses {
    let (key, issue) = pair
    if original.contains(key) {
      continue
    }
    let (reference_side, changed_side, reference, added, changed) = match
      (a.get(key), b.get(key)) {
      (Some(site), None) => ("left", "right", site, left, right)
      (None, Some(site)) => ("right", "left", site, right, left)
      _ => continue
    }
    guard target_evidence(added, key, issue.code) is Present(target) else {
      continue
    }
    guard target_evidence(changed, key, issue.code) is Absent else { continue }
    total += 1
    if crossings.length() < 100 {
      crossings.push({
        reference_side,
        changed_side,
        source_guid: key.source,
        reference,
        target,
        issue,
      })
    }
  }
  (total, crossings)
}

///|
fn merge_rows(
  ancestor : Array[Fact],
  left : Array[Fact],
  right : Array[Fact],
  merged : Array[Fact],
) -> MergeReport {
  let base_notes : Array[Event] = []
  let base = catalog(ancestor, base_notes)
  let a = inspect_against(base, left, true)
  let b = inspect_against(base, right, true)
  let combined = inspect_against(base, merged, true)
  // Sorting here also orders the full event stream used below. The UI cap
  // on the first 2,000 findings does not limit the attribution count.
  let report = finish_review(base, combined, true)
  let complete = evidence_complete(base, base_notes) &&
    evidence_complete(a.scope, a.events) &&
    evidence_complete(b.scope, b.events) &&
    evidence_complete(combined.scope, combined.events)
  let (cross_count, crossings) = if complete {
    attribute_losses(base, a.scope, b.scope, combined)
  } else {
    (0, [])
  }
  {
    schema: "guidtrail/merge-v1",
    left: branch_summary(a),
    right: branch_summary(b),
    merged: report,
    attribution_complete: complete,
    cross_count,
    crossings,
    omitted: cross_count - crossings.length(),
  }
}

///|
/// Compare a common ancestor, two parents and their conflict-free merge.
/// Supply four JSON arrays of scan results. No Git or filesystem dependency.
/// A failure or an incomplete attribution must never be treated as clearance.
#export_name("audit_merge")
pub fn audit_merge(
  ancestor : String,
  left : String,
  right : String,
  merged : String,
) -> String {
  let output = try {
    let base = decode_rows(ancestor)
    let a = decode_rows(left)
    let b = decode_rows(right)
    let result = decode_rows(merged)
    if base.is_empty() || a.is_empty() || b.is_empty() || result.is_empty() {
      return "{\"failure\":\"empty-input\"}"
    }
    merge_rows(base, a, b, result)
  } catch {
    _ => return "{\"failure\":\"invalid-facts\"}"
  }
  @json.to_json(output).stringify()
}
