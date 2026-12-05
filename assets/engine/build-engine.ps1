$ErrorActionPreference = 'Stop'

$engineDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectDirectory = (Resolve-Path (Join-Path $engineDirectory '..\..')).Path
$sourceDirectory = Join-Path $engineDirectory 'source'
$buildDirectory = Join-Path $projectDirectory 'work\engine-build'
$outputFile = Join-Path $projectDirectory 'assets\js\game.js'
$sourceFiles = @(
    'balanceamento.ts', 'batalha.ts', 'cenarios.ts', 'efeitos.ts', 'excecoes.ts',
    'habilidades.ts', 'ia.ts', 'jogo.ts', 'personagens.ts', 'game-data.ts',
    'game-engine.ts', 'combat-animations.ts', 'navigation.ts', 'app.ts'
)

New-Item -ItemType Directory -Force -Path $buildDirectory | Out-Null
$compiler = (Get-Command tsc -ErrorAction Stop).Source
$compilerArguments = @($sourceFiles | ForEach-Object { Join-Path $sourceDirectory $_ }) + @(
    (Join-Path $sourceDirectory 'browser-globals.d.ts'),
    '--target', 'ES2020', '--module', 'NodeNext', '--moduleResolution', 'NodeNext',
    '--outDir', $buildDirectory, '--rootDir', $sourceDirectory, '--skipLibCheck', '--strict', 'false', '--pretty', 'false'
)
& $compiler @compilerArguments
if ($LASTEXITCODE -ne 0) { throw 'A compilação TypeScript do jogo falhou.' }

$factories = foreach ($fileName in $sourceFiles) {
    $compiledFile = Join-Path $buildDirectory ($fileName -replace '\.ts$', '.js')
    $compiledSource = Get-Content -LiteralPath $compiledFile -Raw
    "    '$($fileName -replace '\.ts$', '.js')': function (module, exports, require) {`n$compiledSource`n    }"
}

$bundle = @'
(function () {
  "use strict";
  const factories = {
'@ + ($factories -join ",`n") + @'
  };
  const cache = Object.create(null);
  function load(id) {
    const key = id.replace(/^\.\//, "");
    if (cache[key]) return cache[key].exports;
    const factory = factories[key];
    if (!factory) throw new Error("Módulo TypeScript compilado não encontrado: " + key);
    const module = { exports: {} };
    cache[key] = module;
    factory(module, module.exports, load);
    return module.exports;
  }
  load("app.js");
}());
'@

Set-Content -LiteralPath $outputFile -Value $bundle -Encoding utf8
Write-Output "Aplicação TypeScript compilada em $outputFile"
