# GuidTrail · Unity 资源引用预检

[打开演示](https://daliberr.github.io/guidtrail/) · [English demo](https://daliberr.github.io/guidtrail/#en) · [当前网页包](https://raw.githubusercontent.com/DaliBerr/guidtrail/main/docs/index.html) · [当前命令行](https://raw.githubusercontent.com/DaliBerr/guidtrail/main/docs/cli.mjs) · [样例报告](docs/loss.json) · [验证记录](docs/verification.md)

一个分支新建材质，另一个分支给贴图换了 GUID。两边分别检查都没有错误，Git 也能自动合并。为什么合在一起材质就空了？

**[试试合并前预检](https://daliberr.github.io/guidtrail/#merge)**。看左、右分支和合并结果，再点「试试保留原 .meta」对照。这个样例完全在浏览器内运行。自己的 Git 仓库用下方命令行检查。MoonBit 项目可直接调用 [四快照 API](https://github.com/DaliBerr/guidtrail/blob/main/docs/moonbit.md)。

GuidTrail 让你比较两版 `Assets`。如果新版纹理的 `.meta` 换了 GUID，而材质还在引用旧 GUID，它会告诉你**从哪一行开始查、旧资源在哪、哪些场景值得打开**。直接在磁盘、Git 提交或暂存区上读取，无需安装 Unity 或运行项目脚本。

```text
Port.unity:5 → Parts/Beacon.prefab:5 → Art/Wake.mat:5 → Art/Sea.png
                                        ↑ 仍在使用旧标识
```

## 一分钟试用

1. 打开上方演示，或将当前网页包另存为 `GuidTrail.html` 后断网打开。默认样例显示一条旧引用和一条同路径换 GUID 的提醒。点击「优先检查」查看目标和受影响的场景。
2. 切换到「连同 .meta 移动」。引用仍然成立，移动记录会保留。再试「子对象丢失」，观察 `9007199254740993` 与 `9007199254740992` 的区别。
3. 选择自己两个版本的 `Assets`，点击「开始检查」。只选候选版可检查遗失的元数据、重复 GUID、合并冲突等结构问题。若浏览器不支持选择目录，请用命令行版。
4. 先看错误，再核对提醒与「范围外」。打开相关场景验证。工具不会自动改动项目。

网页不上传选定的文件。目录选择框可能沿用“上传”这个词。单文件不依赖外部脚本、字体、服务或账号。报告含项目内相对路径与标识，分享前请复查。

## 在 MoonBit 中使用

在已有的 MoonBit 工程根目录运行以下命令。第一行刷新包索引，适用于首次使用或本地索引尚未收录该版本的情况。第二行会更新当前工程的依赖。

```sh
moon update
moon add DaliBerr/guidtrail@0.2.0
```

也可以在空目录照着[三个文件的完整示例](https://github.com/DaliBerr/guidtrail/blob/main/docs/moonbit.md)运行。示例用四份内存快照调用 `preview_merge`，先复现一处错误，再保留原标识验证修复。查看 [Mooncakes 文档与版本](https://mooncakes.io/docs/DaliBerr/guidtrail@0.2.0)或[发布验证记录](https://github.com/DaliBerr/guidtrail/blob/main/docs/verification.md)。网页和命令行用户可以直接使用成品。

## 命令行

将上面的当前命令行文件另存为 `guidtrail.mjs`，用 Node.js 20 或更高版本运行。无需安装 npm 包。也可在仓库中直接运行 `node docs/cli.mjs`。首个 [v0.1.0 发布包](https://github.com/DaliBerr/guidtrail/releases/tag/v0.1.0) 未包含首次提交检查和分行引用支持。输入目录可以是项目根目录或其 `Assets`。

```sh
node guidtrail.mjs --example loss
node guidtrail.mjs --example move --json
node guidtrail.mjs ./Project
node guidtrail.mjs ./Before ./After --json
node guidtrail.mjs --base HEAD ./Project
node guidtrail.mjs --staged ./Project
node guidtrail.mjs --example merge
node guidtrail.mjs --merge main feature/boat ./Project --json
```

| 使用方式 | 对照版 | 候选版 |
| --- | --- | --- |
| 一个目录 | 无 | 目录里的文件 |
| 两个目录 | 第一份目录 | 第二份目录 |
| `--base HEAD~1` 或 `--base main` | 本地已有的提交 | 当前磁盘内容，含未跟踪文件 |
| `--staged` | HEAD，首次提交或项目首次加入时仅查索引 | Git 索引中将要提交的内容，忽略未暂存改动 |
| `--merge LEFT RIGHT` | 两个本地提交的唯一最佳共同祖先 | Git 预演的合并树，分别和两个分支的检查结果对照 |

使用 `--staged` 时，若当前分支还没有首个提交，或 HEAD 还没有此项目的资源，就检查已暂存的单个快照。JSON 中的 `compared` 为 `false`。没有暂存资源时仍报 `empty-input`。显式指定 `--base` 时必须有有效的基准版本和资源。

退出码 `0` 代表没有阻断项，`1` 代表发现错误，`2` 代表命令或输入失败。`--strict` 也会因提醒或范围外引用返回 `1`，含外部包的项目请慎用。`--json` 输出 `guidtrail/v1`，命令失败时标准错误输出含 `failure` 的对象。`--max-mib 16` 可调单个文本读取上限，允许 1–64 MiB。使用 Git 模式请采用完整的本地检出并保留可读取的历史对象，无法解析的提交、冲突中的索引或目录内的符号链接会停止执行。

## 合并前发现断链

在仓库中运行 `node docs/cli.mjs --example merge`。输出中的左分支新增了 `Wake.mat`，右分支单独换了贴图 GUID。左侧 0 个错误，右侧 0 个错误和 1 条提醒。合并后出现 1 处断链，退出码为 1。沿 `Wake.mat:5` 可找到关联的 `Beacon.prefab` 和 `Port.unity`。

检查自己的提交需要 Git 2.38 或以上和完整本地历史。可使用本地分支名、提交 ID 或本地存在的远端跟踪分支。两个版本指向的项目须位于同一相对目录，每份快照都要有资源。工具先固定提交，再在临时裸仓库内借用原仓库的对象读取历史，执行 [git merge-tree](https://git-scm.com/docs/git-merge-tree)。不切换分支，不改工作区、暂存区、引用或原对象库。预演忽略未提交内容和本地自定义合并驱动，按 Git 内置规则处理。项目若依赖 UnityYAMLMerge 等自定义工具，真实合并可能不同。

| 读取 `guidtrail/merge-v1` | 含义 |
| --- | --- |
| `git` | 共同祖先、两个提交、临时合并树的 ID。示例不含此项。临时树只保留 ID，用户仓库中可能没有这个对象。 |
| `left`、`right` | 两个分支分别与共同祖先比较的计数。 |
| `merged` | 合并树与共同祖先之间的常规 `guidtrail/v1` 报告，包含原有错误。 |
| `crossings` | 有证据表明一个分支新增引用，另一分支使其失效。包含分支、原始引用位置、目标及合并后报错行。 |
| `cross_count`、`omitted` | 已归因的断链总数和未展开数。最多显示 100 条，独立于普通报告的 2,000 条显示上限。 |
| `attribution_complete` | 为 `false` 时，存在读取或元数据缺口，跳过跨分支归因。此时仍需查看 `merged` 及两个分支。 |

判断新增引用时，内核匹配来源资源 GUID、是否出自元数据、所属对象、目标 GUID 和 fileID，不靠行号猜测。共同祖先已有的绑定不算新增。仅对能证明的资源丢失、子对象丢失和同文件对象丢失给出归因。不能证明来源的错误仍会出现在常规报告中。新旧对象 ID 均以字符串保存。

默认退出码由合并后的常规报告决定，`--strict` 同时阻断无法完成的归因。预演出现文本等 Git 冲突时返回 `merge-conflict`，没有共同历史、存在多个最佳共同祖先或浅克隆时分别返回 `unrelated-history`、`multiple-merge-bases`、`shallow-history`，均以 2 退出。请在自己的分支处理冲突后再检查。大项目需要为四份快照及临时 Git 对象预留空间。

## 如何读报告

| 证据 | 处理 |
| --- | --- |
| `lost-guid` | 旧版有唯一配对的目标，新版不再包含它，仍有引用。先核对是否误换、漏交了元数据，或两个版本范围不一致。 |
| `lost-object`、`lost-local` | 同一份资源中已经见过的对象编号消失了。检查预制件和组件改动。 |
| `ambiguous-ref`、`duplicate-guid` | 多个位置占用同一 GUID。先确定哪个才是原件。 |
| `replaced-guid`、`moved`、`case-move` | 分别是同路径换标识、按原标识移动和仅大小写变化。 |
| `coverage`、`uncertain-loss`、`baseline-gap` | 可读取的证据不足。检查编码、大小、冲突、版本和 Git LFS。 |
| `unknown` | 在两个范围内都没找到唯一目标，也没有可证明的丢失。它可能来自 Packages、内置资源或范围外，也可能一直有问题。 |

- `summary` 保留全部计数。`findings` 按严重度、MoonBit 字符串顺序（长度优先）、行号等排列，最多 2,000 条。`via` 从问题位置向使用方回溯，最多列一条最短链的前 8 步。
- `checks` 在截断前归并全部错误，前 10 组按报错数量排序。`affected_files` 是归并后直接报错的资源路径数，`scene_count` 是能沿明确静态依赖到达的不同场景数，最多列出 4 个示例。一个场景可能关联多组，不能直接把各组场景数相加。
- `outside` 按引用次数计，`outside_groups` 按 GUID 计。`unknown` 列最常见的 25 个 GUID 以及首次出现的位置。`in_scope` 只计带 GUID 且定位到唯一目标的引用。`checked_ids` 计成功匹配文本对象头的引用，包括同文件的本地引用。
- 还原资源前请先在版本库中核对变更。若替换是有意为之，应在 Unity 重新指定引用。不要把一个 GUID 批量替换为另一个。

## 从源码构建

```sh
moon fmt --check
moon check --target js --deny-warn
moon test --target js
moon test --target wasm-gc
moon build --release --target js
node tools/pack.mjs
node --test tests/cli.test.mjs tests/merge.test.mjs
node tests/scale.mjs
```

安装 MoonBit 工具链、Git 与 Node 后，执行 `npm test` 可做内核和命令行的基本检查。离线成品没有运行时第三方 npm 依赖。

### 从干净检出复核两个成品

在可写的干净目录中使用 Node 24.14.0 和下列命令。第一条安装锁定的测试工具。第二条检查格式，分别检查和测试 JS 与 Wasm GC，重建网页和命令行文件，再执行源码版及打包版命令行、模拟网页和规模测试。若成品与仓库记录不一致，命令会报告具体文件并退出失败。重建会写入 `docs/index.html` 与 `docs/cli.mjs`。

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm run verify
pwsh -NoProfile -File ./tools/Test-MoonPackage.ps1
```

[持续集成流程](.github/workflows/verify.yml)在标准 Windows 运行器上使用固定的 MoonBit 编译器和核心库。用其他编译器得到的字节可能不同。手动复现和离线归档用法见[验证记录](docs/verification.md)。

| 模块 | 实际工作 |
| --- | --- |
| [facts.mbt](facts.mbt)、[reader.mbt](reader.mbt)、[block.mbt](block.mbt) | 路径和扩展名策略、根 GUID、对象头、花括号及分行引用、原始行号。 |
| [catalog.mbt](catalog.mbt)、[impact.mbt](impact.mbt) | 建立唯一归属索引、比较对象、保留外部引用、从所有场景同时广度优先搜索。 |
| [priorities.mbt](priorities.mbt)、[audit.mbt](audit.mbt) | 错误归并、反向求可达场景、确定报告次序与数量上限、构建 JSON。 |
| [merge.mbt](merge.mbt) | 对照共同祖先、左右分支和无冲突合并结果，匹配稳定的引用身份，生成跨分支断链证据。 |
| [snapshot.mbt](snapshot.mbt) | 让其它 MoonBit 工程直接构造快照，检查输入并读取报告字段，免去逐文件的 JSON 编解码。 |
| [host/](host/) | 文件和 Git 访问、容量检查、双语界面、示例和结果展示。 |
| [tools/pack.mjs](tools/pack.mjs) | 将同一份 MoonBit JS 产物与许可声明分别嵌入两个文件。 |

## 支持的引用写法

同一个对象引用可以写成 `{fileID: 2800000, guid: …, type: 3}`，也可以把字段分行写在一个缩进块或列表项中。分行形式报告 `fileID` 所在的行。只接收一个 `fileID` 和可选的 `guid`、`type`，保留 64 位对象编号。遇到重复字段、无效编号、错误缩进或混入无关字段的可疑引用，检查结果会标记覆盖不足。请人工核对这些行。示例可见[引用读取测试](block_wbtest.mbt)。

## 边界与来源

这是面向常用 Unity 文本序列化格式的静态预检。只看 `Assets`。不解析通用 YAML、运行时代码、字符串地址、模型内部数据或资源包加载结果。单次快照最多 100,000 个文件、256 MiB 所读内容与 48 MiB 索引，默认单个文本最多 8 MiB。为大型项目预留足够内存。只读磁盘时建议暂停导入和写入。文件仅看名称或未覆盖的情况不等于验证通过。**仍需在 Unity 中重新导入并试玩。**

原创项目，使用 Apache-2.0 发布。未移植现有扫描器。详见[设计依据和 Unity 官方资料](docs/decisions.md)、[项目许可](LICENSE)、[MoonBit core 许可](licenses/core.LICENSE)与[第三方声明](licenses/core.NOTICE)。公开样本只用于读取与验证，未打包进成品。与 Unity 官方无隶属关系。

**AI 使用披露**　DaliBerr 授权制作和公开此项目。OpenAI Codex 自主完成了方案、实现、测试执行、示例、文档、PR 与打包。当前记录不代表独立人工代码审核、真实生产部署或 Unity 编辑器验收。

## English quick start

To use the [MoonBit library](https://mooncakes.io/docs/DaliBerr/guidtrail@0.2.0) in an existing module, run `moon update` to refresh a new or outdated registry index, then `moon add DaliBerr/guidtrail@0.2.0`. The standalone HTML and CLI already include the library.

[Compare a four-snapshot example](https://daliberr.github.io/guidtrail/#en-merge). One branch adds a material, the other replaces a texture's GUID. Both pass separately. Run `node docs/cli.mjs --example merge` to see why the merge fails, or `node docs/cli.mjs --merge main feature/boat . --json` with two local commits and Git 2.38+. The preview uses a temporary bare repository and Git's built-in drivers. It ignores uncommitted changes. A conflict or unsupported history exits 2. Read `merged` for all problems and `crossings` for proven cross-branch losses. An incomplete attribution is explicit and fails strict mode. The [MoonBit consumer example](https://github.com/DaliBerr/guidtrail/blob/main/docs/moonbit.md) runs without Git.

GuidTrail is a local, read-only preflight for Unity assets. [Open the English demo](https://daliberr.github.io/guidtrail/#en) or save the current `docs/index.html` and `docs/cli.mjs` as `GuidTrail.html` and `guidtrail.mjs`. The v0.1.0 archive predates block references and first-commit checks. Try `node guidtrail.mjs --example loss`, then `--example move`. Use `--staged .` to compare HEAD to the Git index. A branch without a first commit or a project with no assets at HEAD gets an index-only check (`compared: false`). Exit codes are 0 for no blocking findings, 1 for findings, and 2 for input or execution failures. Unknown package IDs stay separate. Use Unity to confirm the impact. This original Apache-2.0 project was designed, implemented, tested and documented with autonomous OpenAI Codex assistance.
