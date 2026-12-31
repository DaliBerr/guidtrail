# Verification notes

## 2026-12-31 · Install the published module

OpenAI Codex checked [DaliBerr/guidtrail 0.2.0](https://mooncakes.io/docs/DaliBerr/guidtrail@0.2.0), published from [0eed16c](https://github.com/DaliBerr/guidtrail/tree/0eed16c). The registry reported a successful build. The [downloaded archive](https://download.mooncakes.io/user/DaliBerr/guidtrail/0.2.0.zip) matched the local package byte for byte. It contains 46 files and has SHA-256 `c7d989cc1e82d73b60d05534bed9e52a0b337222b5612163ef65b8477ef784cf`.

The [three-file example](moonbit.md) ran in a separate directory on Windows with Moon 0.1.20261218, a new `MOON_HOME`, no registry credentials, and no workspace override. An empty index initially failed to resolve the module. After `moon update`, Moon fetched the dependency from the registry. Both JS and Wasm GC reported zero errors on either parent, one cross-branch loss at `Assets/Wake.mat:3` after merging, and zero losses after restoring the texture GUID. The standalone demo has a longer material file and reports line 5.

## 2026-12-31 · Preview a merge with two independently clean parents

The Git host resolves both local commits once. A temporary bare repository borrows the checkout's objects and runs the built-in merge strategy. No checkout or index update is needed. The MoonBit module evaluates the common ancestor, both parents and the merged tree. It attributes a lost reference to opposite changes only when the incoming reference and the removal are both independently observable. Warnings are separate from errors.

OpenAI Codex ran these checks using the pinned Windows toolchain, Node 24.14.0 and Git 2.47.0.windows.1.

| Check | Result and scope |
| --- | --- |
| MoonBit | 45 tests per target on JavaScript and Wasm GC. Includes four public-API tests and a 2,104-error case with 103 new losses after the first 2,001 inherited errors. |
| CLI | 19 groups on the source CLI and 19 on the standalone file. Eight groups cover merge previews. An actual merge in a disposable repository matched the predicted tree ID and ordinary comparison report. |
| Read-only preview | Tests compare HEAD, refs, index bytes, tracked and untracked fixture contents and object counts before and after the preview. Conflicting edits stop the preview. Other cases include a nested Unicode path with brackets, a safe rename, an existing error after a line shift, shallow and unrelated histories and multiple merge bases. |
| HTML | Six offline DOM groups, plus the optional Robotics Hub DOM comparison. A separate local headless Edge check exercised both languages, the repair toggle and JSON export at 320, 390, 768 and 1,280 CSS pixels, with networking disabled. |
| Package | The [consumer check](../tools/Test-MoonPackage.ps1) reads the three code blocks in the [guide](moonbit.md) inside the packaged ZIP. It runs both targets from another module in a temporary workspace. The broken variant finds one crossing and the preserved identity variant finds none. |
| Public sample | The optional [field test](../tests/field.mjs) checked 2,030 references from the pinned Unity example below. For each of 42 targets it simulated a new group of references on one parent and a GUID replacement on the other, using in-memory facts. All 643 expected losses were attributed. Moving the 42 targets with metadata produced zero cross-branch alerts. |

The sample transformations are synthetic. They do not measure error rates on production merges. They are separate from the real Git fixtures. No Unity Editor, import or Play Mode check was performed. An attributed loss still needs review in the project.

## 2026-12-29 · Index and block references

The CLI now distinguishes an unborn branch from a broken Git object and checks a new project's staged snapshot before it has a baseline. Tests also cover a nested project in an existing checkout, a missing object and an unstaged edit that disagrees with the index.

An indented pointer reports the physical line of `fileID`. Tests exercise reversed field order, lists, comments, quoted prose, metadata, multiple object headers and signed 64-bit IDs. Ambiguous maps get a coverage warning. The old reader failed five dedicated cases, including a changed texture that produced zero errors. The revised reader reported the lost target at the expected line.

OpenAI Codex ran 33 tests on each of JS and Wasm GC, 11 CLI groups on each of the modular and standalone builds, and six DOM groups including the optional Robotics Hub comparison. The field checks below again found all 643 injected losses, 42 moves and 62 scene relationships. This is static analysis. No Unity Editor import or Play Mode test was performed.

## Reproduce the current builds in a fresh checkout

The [CI job](../.github/workflows/verify.yml) uses a standard Windows image for public repositories. Its GitHub token is read-only. Checkout does not persist credentials. The two JavaScript actions are pinned to commits. Only development tools use npm packages. No browser runtime dependency, cloud account or Unity installation is required.

In a **fresh PowerShell 7 process on Windows x64**, with Node 24.14.0 and Git installed, run the following in a clean checkout. Use a new destination outside the checkout. The script sets the toolchain for that process only. Do not direct it at an existing installation.

```powershell
$dest = Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
& ./tools/New-CiToolchain.ps1 -Destination $dest
npm ci --ignore-scripts --no-fund --no-audit
npm run verify
& ./tools/Test-MoonPackage.ps1
```

`New-CiToolchain.ps1` downloads compiler version `1.0.0-rc3+59b6157b9` and the matching core archive from the MoonBit distribution site. It checks both archive digests before extraction, then builds the JS and Wasm GC core libraries. Pass `-ArchiveDirectory PATH` to use copies named `moonbit-windows-x86_64.zip` and `core-latest.zip` matching the digests below. The compiler digest was checked against its distributor checksum. The core digest pins the observed copy. It is not a separately authenticated publisher checksum.

`npm run verify` checks formatting, treats MoonBit check warnings as failures, runs both test targets, and builds the release JavaScript. It regenerates and compares both standalone files byte for byte with their pre-build contents. Any drift fails the check. It then tests the source CLI and packed CLI independently, loads the packed HTML in jsdom, and exercises the 5,000-asset case. The external Robotics Hub sample is optional and is never downloaded in CI. To run it locally, use the commands under the separate sample and DOM sections below.

## 2026-12-28 · Original v0.1.0 baseline

All checks below concern the static scanner. OpenAI Codex executed them on Windows. The DOM tests simulate directory selection. No browser layout check, hardware device test, Unity Editor import, Play Mode test or external review is implied.

## Toolchain and build

- MoonBit `moonc v1.0.0-rc3+59b6157b9` (2026-12-22), `moon 0.1.20261218`, Node `24.14.0`.
- Windows SDK ZIP SHA-256 `185e2d51d0e8f64fbd08b78927f5f3ef10c88b7207adcb3771ecd3222edae1b2` was matched against the distributor's checksum. The separately downloaded MoonBit core ZIP measured `c296c4cc51ad9f683c655687c7675af5aee628d781f499fe08b64330d9dc01ff` locally. That second value has no independent checksum confirmation.
- The standalone builds use the release JS target, including license and notice text. No Unity sample files or runtime npm packages are included. A newer compiler can change emitted bytes. The packaging script checks the expected module layout.

```sh
moon fmt --check
moon check --target js --deny-warn
npm test
node tests/scale.mjs
```

`npm test` runs both MoonBit targets, rebuilds both single files and runs CLI tests on the modular host. To check the portable CLI instead, set `GUIDTRAIL_TEST_CLI` to the absolute path of `docs/cli.mjs` before invoking `node --test tests/cli.test.mjs`.

| Test surface | Result |
| --- | --- |
| MoonBit libraries | 28 tests on JS, the same 28 on Wasm GC. Includes exact Int64 IDs, comments, wrapped pointers, malformed input, cycles and truncation. |
| Node CLI | 7 integration groups, including a real nested temporary Git repository with different staged and unstaged contents, Unicode paths, bad encodings, junctions and exit codes. |
| DOM | 5 synthetic groups plus 1 optional field comparison. Tests four sample reports, language switch, privacy, selection fallback, paging, hostile file names, cancellation and incomplete input. |
| Bounded load | Two 10,000-file synthetic snapshots. 5,000 assets, 10,000 links in each, 5,000 outside groups in the candidate. A single replaced target produces 4,801 errors and 1 warning. The detail list omits 2,802 entries. The priority list still counts all 4,801 errors in one group. |

One run of the load test took 670 ms to generate and read both snapshots and 756 ms to compare them. Node reported peak RSS of 235 MiB. These are local observations with generated data in memory. Disk I/O, a different engine or more complex files can change those figures.

## Independent cross-check on a public project

[Unity Robotics Hub, PickAndPlaceProject](https://github.com/Unity-Technologies/Unity-Robotics-Hub/tree/b8d1e1d4c76c9ce75fc145cdbf55a9072cc77364/tutorials/pick_and_place/PickAndPlaceProject) was read from its pinned revision. No sample scripts ran. Only the `Assets` directory is needed.

```sh
git clone --filter=blob:none --no-checkout https://github.com/Unity-Technologies/Unity-Robotics-Hub.git ../robotics-fixture
git -C ../robotics-fixture sparse-checkout init --cone
git -C ../robotics-fixture sparse-checkout set tutorials/pick_and_place/PickAndPlaceProject/Assets
git -C ../robotics-fixture checkout --detach b8d1e1d4c76c9ce75fc145cdbf55a9072cc77364
node tests/field.mjs ../robotics-fixture/tutorials/pick_and_place/PickAndPlaceProject
node docs/cli.mjs --base HEAD ../robotics-fixture/tutorials/pick_and_place/PickAndPlaceProject --json
```

The commands above use a separate sibling directory. The first checkout requires Internet access. The scanner reads the checkout locally.

1. An independent, deliberately narrow regular expression in [tests/field.mjs](../tests/field.mjs) extracts the pointer forms used in this fixture. It agrees on the file, line, decimal file ID and GUID of every non-null pointer. It separately checks header counts and root metadata.
2. The reference snapshot has 171 files, 76 assets, 95 paired metadata entries including folders, five scenes and 953 headers. Of 2,030 pointers, 1,268 are local to a file, 643 have a unique in-scope GUID and 119 point to 14 outside GUIDs. There were zero blocking findings or warnings on this snapshot. Only 5,199,799 payload bytes needed decoding.
3. For each of 42 referenced owner identities in turn, the script changes one metadata GUID **in memory**. All 643 expected reference sites across the trials are identified, 22 with a nonempty upstream path. In 42 separate path-only move trials, moving the sidecar with the asset yields one move per trial and no blocking errors.
4. A separate forward walk starting at each scene agrees with the reverse traversal on the number of scenes per replacement trial, totaling 62 scene-to-target pairs.
5. The DOM adapter received the same files in opposite orders as directory selections. The downloaded JSON matched the CLI comparison of the local checkout against its Git commit, including the outside list.

These checks validate this fixture and the stated mutations. They cannot establish accuracy for every Unity version, custom asset pipeline, or valid YAML form. In particular, observed outside links have not been independently resolved against packages.

## Optional offline DOM checks

With Node 24, install `jsdom@27.4.0` in a separate test directory and point `NODE_PATH` at its `node_modules`. For example, from PowerShell in this repository after building the release files, run the following. npm needs network access only for dependency installation.

```powershell
npm install --prefix .test/dom --ignore-scripts --no-fund --no-audit jsdom@27.4.0
$env:NODE_PATH = (Resolve-Path .test/dom/node_modules).Path
node --test tests/window.cjs
$env:GUIDTRAIL_FIELD = (Resolve-Path ../robotics-fixture/tutorials/pick_and_place/PickAndPlaceProject).Path
node --test tests/window.cjs
```

The harness denies resource loads and checks for unexpected fetches. The HTML has a restrictive content security policy, uses text nodes for report data and offers an explicit local JSON download. jsdom does not enforce browser CSP, render physical layouts, or operate an OS folder dialog.

## Development trail

[Plan](https://github.com/DaliBerr/guidtrail/commit/d9cea00) → [reader](https://github.com/DaliBerr/guidtrail/commit/1b303d2) → [comparison](https://github.com/DaliBerr/guidtrail/commit/e6815c6) → [Git and field verification](https://github.com/DaliBerr/guidtrail/commit/0261c05) → [offline hosts](https://github.com/DaliBerr/guidtrail/commit/49209c6) → [grouping PR](https://github.com/DaliBerr/guidtrail/pull/1).
