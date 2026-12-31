# 在另一个 MoonBit 工程里复现跨分支断链

无需 Unity 或 Git。这个小程序从四份内存数据生成可验证的报告。它和 CLI 使用同一份公开 API。命令行工具另外负责从 Git 读取快照。

## 准备文件

在已有 MoonBit 工作区之外选一个空目录，新建以下三个文件。示例已经在 `moon.mod` 声明了 [Mooncakes 上的 0.2.0](https://mooncakes.io/docs/DaliBerr/guidtrail@0.2.0)，无需再执行 `moon add`。

### moon.mod

```moonbit
name = "fixture/consumer"

version = "0.1.0"

import {
  "DaliBerr/guidtrail@0.2.0",
}
```

### moon.pkg

```moonbit
import {
  "DaliBerr/guidtrail",
  "moonbitlang/core/json",
}

pkgtype(kind: "executable")
```

### main.mbt

```moonbit
///|
fn main {
  let a = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  let b = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  fn snapshot(guid : String, added : Bool) -> @guidtrail.Snapshot raise @guidtrail.SnapshotError {
    let s = @guidtrail.Snapshot::new()
    s.add("Assets/Sea.png", "")
    s.add("Assets/Sea.png.meta", "guid: " + guid)
    if added {
      let body = "--- !u!21 &2\nMaterial:\n  ref: {fileID: 1, guid: " + a + ", type: 3}"
      s.add("Assets/Wake.mat", body)
      s.add("Assets/Wake.mat.meta", "guid: cccccccccccccccccccccccccccccccc")
    }
    s
  }
  let report = @guidtrail.preview_merge(
    snapshot(a, false), snapshot(a, true), snapshot(b, false), snapshot(b, true),
  )
  println(@json.to_json(report).stringify())
}
```

## 从公共仓库运行

在示例目录中先更新索引，再选一个编译目标运行。首次获取依赖需要网络。若出现 `module was not found in the registry`，请检查 `moon update` 是否成功，并核对模块名的大小写。

```sh
moon update
moon run . --target js
moon run . --target wasm-gc
```

两种目标各输出一行 JSON。左分支保留原贴图并新增材质，右分支重新生成贴图的元数据。每个分支都能单独通过。合在一起，材质找不到旧标识。

| 检查字段 | 预期值 |
| --- | --- |
| `schema` | `guidtrail/merge-v1` |
| `left.errors`、`right.errors` | 均为 0 |
| `merged.summary.errors`、`cross_count` | 均为 1 |
| `crossings[0].reference_side` | `left` |
| `crossings[0].issue.file`、`line` | `Assets/Wake.mat` 第 3 行 |
| `crossings[0].target` | `Assets/Sea.png` |

将两个 `snapshot(b, …)` 的第一个参数都改为 `a`，删除不再使用的 `let b = …`，模拟保留旧标识。再运行一次，错误数和跨分支断链数都应为零。

如果要测试本地源码，可将示例放到 `app` 目录，旁边放一份 `guidtrail` 源码。在它们共同的上级目录运行 `moon work init app guidtrail`，然后在 `app` 中运行示例。该工作区使用本地依赖，不能用来验证公共仓库是否可下载。

## 接入自己的数据

使用 MoonBit 时可直接访问 `report.merged.summary.errors`、`report.cross_count` 和 `report.crossings`。只有最后一行演示导出时用到 JSON。也可用 `current.inspect()` 检查单个版本，或用 `current.inspect(base=older)` 对比两个版本。没有读到文件内容时用 `s.unreadable(path, @guidtrail.TextLimit)` 等显式说明原因。重复路径、非法路径和空快照分别产生 `DuplicatePath`、`BadPath` 和 `EmptySnapshot`。

下面是提供给跨语言调用方的 JSON 接口。

- `file_kind(path)` 接收以 `Assets/` 开头、斜杠分隔的项目内路径。返回读取策略。文件类型范围和体积限制见 [README](https://github.com/DaliBerr/guidtrail#readme)。
- `scan(path, text, state)` 每次处理一个文件，返回一条 JSON 记录。正常状态传空字符串。名称索引的二进制资源不需要传原始内容。无法读取的文本可标记为 `binary`、`large` 或 `encoding`。不要直接跳过读取失败的文件。
- `audit(before, after)` 接收两个 JSON 记录数组字符串。单快照检查将第一个参数设为空字符串。
- `audit_merge(base, left, right, merged)` 的四个参数均为完整的 JSON 记录数组字符串，必须覆盖同一项目范围。调用方负责确保第四份确实来自同一对父提交的无冲突合并。不要把一份分支的文件简单覆盖到另一份上。
- 先检查是否存在 `failure`，再检查 `merged.summary`、`attribution_complete` 和 `cross_count`。没有归因记录仍可能有其他错误。输入未经信任时，调用方还需要限制文件数、字节数和内存开销。API 只对所给的证据做静态判断。

[验证脚本](https://github.com/DaliBerr/guidtrail/blob/main/tools/Test-MoonPackage.ps1)直接读取本页的三个代码块，用本地打包的模块运行，再验证修复前后的结果。
