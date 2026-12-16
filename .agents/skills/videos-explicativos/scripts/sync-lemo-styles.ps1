<#
.SYNOPSIS
  Sincroniza los archivos limpios de dirección de arte (STYLE.md + style.json)
  desde lemomo-ai/lemo-opuscar hacia .agents/kit/lemo-styles/.
#>
[CmdletBinding()]
param(
    [string]$RepoUrl = "https://github.com/lemomo-ai/lemo-opuscar.git"
)

$ErrorActionPreference = "Stop"

# Resolver la raíz del repositorio VDO (4 niveles arriba desde .agents/skills/videos-explicativos/scripts)
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..\..\..")).Path
$destRoot = Join-Path $repoRoot ".agents\kit\lemo-styles"
$tmpClone = Join-Path ([System.IO.Path]::GetTempPath()) ("lemo-sync-" + [System.Guid]::NewGuid().ToString("N"))

try {
    Write-Host "Clonando catálogo ligero de $RepoUrl..."
    & git clone --quiet --depth 1 --filter=blob:none --sparse --branch main $RepoUrl $tmpClone
    if ($LASTEXITCODE -ne 0) {
        throw "Error al clonar $RepoUrl (código $LASTEXITCODE)."
    }

    Push-Location $tmpClone
    try {
        & git sparse-checkout set --no-cone "/*" "!/styles/*/demo/" "!/styleboard/" "!/docs/" "!/core/" "!/tools/" "!/plugin/" "!/styles/*/poster.jpg"
        if ($LASTEXITCODE -ne 0) {
            throw "Error en git sparse-checkout (código $LASTEXITCODE)."
        }
    }
    finally {
        Pop-Location
    }

    New-Item -ItemType Directory -Force -Path (Join-Path $destRoot "styles"), (Join-Path $destRoot "LICENSES") | Out-Null

    $styleDirs = Get-ChildItem (Join-Path $tmpClone "styles") -Directory | Where-Object { $_.Name -ne "_template" }
    $copiedCount = 0

    foreach ($dir in $styleDirs) {
        $srcStyleMd = Join-Path $dir.FullName "STYLE.md"
        $srcStyleJson = Join-Path $dir.FullName "style.json"
        if ((Test-Path $srcStyleMd) -and (Test-Path $srcStyleJson)) {
            $targetDir = Join-Path $destRoot ("styles\" + $dir.Name)
            New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
            Copy-Item -LiteralPath $srcStyleMd -Destination (Join-Path $targetDir "STYLE.md") -Force
            Copy-Item -LiteralPath $srcStyleJson -Destination (Join-Path $targetDir "style.json") -Force
            $copiedCount++
        }
    }

    foreach ($relPath in @("DIRECTOR.md", "MY-STYLES.md", "LICENSE", "LICENSES\CC-BY-NC-4.0.txt", "LICENSES\MIT.txt")) {
        $srcFile = Join-Path $tmpClone $relPath
        if (Test-Path $srcFile) {
            Copy-Item -LiteralPath $srcFile -Destination (Join-Path $destRoot $relPath) -Force
        }
    }

    Write-Host "Sincronización completa: $copiedCount estilos actualizados en $destRoot"
}
finally {
    if (Test-Path $tmpClone) {
        cmd /c attrib -r -s -h /s /d "$tmpClone\*" 2>$null | Out-Null
        Remove-Item -LiteralPath $tmpClone -Recurse -Force -ErrorAction SilentlyContinue
    }
}
