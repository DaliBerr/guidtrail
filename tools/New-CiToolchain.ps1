# Extract the exact Windows compiler and core used to generate the two
# checked-in files. This helper never changes a user's MoonBit installation.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Destination,
    [string]$ArchiveDirectory
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$base = [System.IO.Path]::GetFullPath($Destination)
if (Test-Path -LiteralPath $base) {
    throw 'Choose a new, empty toolchain location.'
}
$version = '1.0.0-rc3%2B59b6157b9'
$compilerHash = '185e2d51d0e8f64fbd08b78927f5f3ef10c88b7207adcb3771ecd3222edae1b2'
$coreHash = 'c296c4cc51ad9f683c655687c7675af5aee628d781f499fe08b64330d9dc01ff'
$null = New-Item -ItemType Directory -Path $base
function Get-GuidTrailArchive([string]$RelativeUrl, [string]$LocalName, [string]$Expected) {
    if ($ArchiveDirectory) {
        $path = Join-Path $ArchiveDirectory $LocalName
    } else {
        $path = Join-Path $base $LocalName
        Invoke-WebRequest -Uri ("https://cli.moonbitlang.com/" + $RelativeUrl) -OutFile $path -TimeoutSec 120
    }
    if ((Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $Expected) {
        throw "Archive checksum mismatch for $LocalName."
    }
    return (Get-Item -LiteralPath $path).FullName
}
$tool = Get-GuidTrailArchive "binaries/$version/moonbit-windows-x86_64.zip" 'moonbit-windows-x86_64.zip' $compilerHash
$core = Get-GuidTrailArchive "cores/core-$version.zip" 'core-latest.zip' $coreHash
$sdk = Join-Path $base 'sdk'
[System.IO.Compression.ZipFile]::ExtractToDirectory($tool, $sdk)
[System.IO.Compression.ZipFile]::ExtractToDirectory($core, (Join-Path $sdk 'lib'))
$env:MOON_HOME = $sdk
$env:PATH = (Join-Path $sdk 'bin') + [IO.Path]::PathSeparator + $env:PATH
$moon = Join-Path $sdk 'bin/moon.exe'
Push-Location -LiteralPath (Join-Path $sdk 'lib/core')
try {
    foreach ($target in 'js','wasm-gc') {
        & $moon bundle --target $target --warn-list -a --quiet
        if ($LASTEXITCODE -ne 0) { throw "Core bundle failed for $target." }
    }
} finally {
    Pop-Location
}
& $moon version --all
if ($LASTEXITCODE -ne 0) { throw 'Compiler version check failed.' }
