///|
priv struct Edge {
  to : String
  site : Site
}

///|
priv struct Parent {
  from : String
  site : Site
}

///|
#derive(ToJson)
priv struct Outside {
  guid : String
  site : Site
  mut uses : Int32
}

///|
priv struct Graph {
  edges : Map[String, Array[Edge]]
  outside : Map[String, Outside]
  mut pointers : Int32
  mut checked_ids : Int32
  mut out_of_scope : Int32
  mut in_scope : Int32
}

///|
fn make_graph() -> Graph {
  {
    edges: Map([]),
    outside: Map([]),
    pointers: 0,
    checked_ids: 0,
    out_of_scope: 0,
    in_scope: 0,
  }
}

///|
fn first_six(paths : Array[String]) -> Array[String] {
  if paths.length() <= 6 {
    return paths
  }
  paths[:6].to_owned()
}

///|
fn at_ref(
  level : String,
  code : String,
  f : Fact,
  x : Link,
  previous : String,
  related : Array[String],
) -> Event {
  event(
    level,
    code,
    f.path,
    line=x.line,
    guid=x.guid,
    file_id=x.file_id,
    owner=x.owner,
    previous~,
    related~,
  )
}

///|
fn objects(
  old : Catalog,
  fresh : Catalog,
  graph : Graph,
  f : Fact,
  x : Link,
  target : String,
  issues : Array[Event],
) -> Unit {
  guard fresh.objects.get(target) is Some(now) else { return }
  if now.contains(x.file_id) {
    graph.checked_ids += 1
    return
  }
  guard fresh.by_path.get(target) is Some(id) else { return }
  guard fresh.solo(id) is Some(_) else { return }
  guard old.solo(id) is Some(prev) else { return }
  guard old.objects.get(prev) is Some(past) else { return }
  if past.contains(x.file_id) {
    issues.push(
      at_ref(
        "error",
        if x.guid == "" {
          "lost-local"
        } else {
          "lost-object"
        },
        f,
        x,
        prev,
        [target],
      ),
    )
  }
}

///|
/// A GUID outside both snapshots is deliberately separate from a positive
/// observation of an asset disappearing. Do not flag package GUIDs as broken.
fn connect(old : Catalog, fresh : Catalog, issues : Array[Event]) -> Graph {
  let graph = make_graph()
  for f in fresh.entries {
    let src = stem(f.path)
    for x in f.links {
      graph.pointers += 1
      if x.guid == "" {
        if f.kind == "yaml" {
          objects(old, fresh, graph, f, x, src, issues)
        }
        continue
      }
      match fresh.by_guid.get(x.guid) {
        Some([target]) => {
          graph.in_scope += 1
          graph.edges
          .get_or_init(src, fn() { [] })
          .push({ to: target, site: { file: f.path, line: x.line, }, })
          objects(old, fresh, graph, f, x, target, issues)
        }
        Some(paths) =>
          issues.push(
            at_ref("error", "ambiguous-ref", f, x, "", first_six(paths)),
          )
        None =>
          if old.solo(x.guid) is Some(prev) {
            issues.push(
              at_ref(
                if fresh.meta_gap {
                  "warning"
                } else {
                  "error"
                },
                if fresh.meta_gap {
                  "uncertain-loss"
                } else {
                  "lost-guid"
                },
                f,
                x,
                prev,
                [],
              ),
            )
          } else {
            graph.out_of_scope += 1
            let row = graph.outside.get_or_init(x.guid, fn() {
              { guid: x.guid, site: { file: f.path, line: x.line, }, uses: 0, }
            })
            row.uses += 1
          }
      }
    }
  }
  graph
}

///|
/// One multi-source walk assigns the nearest scene to every reachable file.
/// Equal-distance roots follow sorted path order. Cycles cost one visit per
/// asset. Keep at most eight hops of context in the human-facing report.
fn trace_scenes(fresh : Catalog, graph : Graph, issues : Array[Event]) -> Unit {
  let queue : Array[String] = []
  let parents : Map[String, Parent] = Map([])
  let seen : Map[String, Bool] = Map([])
  for f in fresh.entries {
    if f.path.to_lower().has_suffix(".unity") {
      queue.push(f.path)
      seen[f.path] = true
    }
  }
  let mut head = 0
  while head < queue.length() {
    let path = queue[head]
    head += 1
    if graph.edges.get(path) is Some(edges) {
      for e in edges {
        if seen.contains(e.to) {
          continue
        }
        seen[e.to] = true
        parents[e.to] = { from: path, site: e.site, }
        queue.push(e.to)
      }
    }
  }
  for problem in issues {
    let mut current = stem(problem.file)
    while parents.get(current) is Some(p) {
      problem.via.push(p.site)
      current = p.from
      if problem.via.length() == 8 {
        break
      }
    }
  }
}
