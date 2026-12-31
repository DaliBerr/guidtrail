# Rebuild the module and exercise its documented API from an unrelated package.
# Use the installed SDK only. No account, registry publish or external app.
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$repo = Split-Path $PSScriptRoot -Parent
$parent = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$leaf = 'guidtrail-consumer-' + [guid]::NewGuid().ToString('N')
$root = [IO.Path]::GetFullPath((Join-Path $parent $leaf))
if ([IO.Path]::GetRelativePath($parent, $root) -cne $leaf) { throw 'Unexpected test location' }
$null = New-Item -ItemType Directory -Path $root
Push-Location -LiteralPath $repo
try {
    $version = (Get-Content -LiteralPath 'package.json' -Raw | ConvertFrom-Json).version
    if ($version -notmatch '^\d+\.\d+\.\d+$') { throw 'Invalid version' }
    & moon package --frozen
    if ($LASTEXITCODE) { throw 'Cannot package module' }
    $zip = Join-Path $repo "_build/publish/DaliBerr-guidtrail-$version.zip"
    $lib = Join-Path $root 'lib'
    $app = Join-Path $root 'app'
    [IO.Compression.ZipFile]::ExtractToDirectory($zip, $lib)
    $null = New-Item -ItemType Directory -Path $app
    $guide = [IO.File]::ReadAllText((Join-Path $lib 'docs/moonbit.md'))
    $blocks = [regex]::Matches($guide, '(?ms)^### (moon\.mod|moon\.pkg|main\.mbt)\s+```moonbit\r?\n(.*?)^```')
    if ($blocks.Count -ne 3) { throw 'The documented example must contain exactly three files' }
    foreach ($block in $blocks) {
        [IO.File]::WriteAllText((Join-Path $app $block.Groups[1].Value), $block.Groups[2].Value)
    }
    $module = [IO.File]::ReadAllText((Join-Path $app 'moon.mod'))
    if (!$module.Contains("DaliBerr/guidtrail@$version")) { throw 'Example uses the wrong version' }
    Set-Location -LiteralPath $root
    & moon work init app lib
    if ($LASTEXITCODE) { throw 'Cannot construct local workspace' }
    foreach ($phase in 'broken','restored') {
        if ($phase -eq 'restored') {
            $main = Join-Path $app 'main.mbt'
            $code = [IO.File]::ReadAllText($main)
            $code = $code.Replace('snapshot(b,', 'snapshot(a,').Replace('let b =', 'let _b =')
            [IO.File]::WriteAllText($main, $code)
        }
        foreach ($target in 'js','wasm-gc') {
            $raw = & moon run ./app --target $target --frozen
            if ($LASTEXITCODE) { throw "Consumer execution failed on $target" }
            $data = $raw | ConvertFrom-Json
            $expected = [int]($phase -eq 'broken')
            if ($data.schema -cne 'guidtrail/merge-v1' -or
                $data.left.errors -ne 0 -or $data.right.errors -ne 0 -or
                $data.merged.summary.errors -ne $expected -or
                $data.cross_count -ne $expected -or !$data.attribution_complete) {
                throw "Unexpected consumer result on $target ($phase)"
            }
            if ($expected) {
                $c = $data.crossings[0]
                if ($c.reference_side -cne 'left' -or $c.changed_side -cne 'right' -or
                    $c.target -cne 'Assets/Sea.png' -or $c.issue.file -cne 'Assets/Wake.mat' -or
                    $c.issue.line -ne 3) { throw 'Wrong source or target in example' }
            }
            Write-Output "Module consumer $target / $phase passed"
        }
    }
} finally {
    Pop-Location
    $resolved = (Resolve-Path -LiteralPath $root).Path
    if ([IO.Path]::GetRelativePath($parent, $resolved) -cne $leaf) { throw 'Unexpected cleanup location' }
    Remove-Item -LiteralPath $resolved -Recurse -Force
}
