# Abismo de Eldrath

O código-fonte do jogo fica em TypeScript. `src/game` contém as regras, personagens, habilidades, efeitos, cenários e IA; `src/ui` contém a navegação, a integração com o motor e as animações; `src/data` contém o catálogo usado pela interface.

`assets/js/game.js` é um bundle gerado. Edite os arquivos em `src` e gere o bundle antes de abrir o jogo.

## Compilar

```powershell
./scripts/build-engine.ps1
```

## Executar localmente

```powershell
./scripts/run-game.ps1
```

Abra `http://127.0.0.1:8000/index.html`. Para usar outra porta, passe `-Port`, por exemplo `./scripts/run-game.ps1 -Port 8080`. Encerre o servidor com `Ctrl+C`.

As páginas antigas `aa.html` e `selacao de personagens.html` continuam como redirecionamentos para `index.html`; elas não mantêm lógica de jogo separada.

Mana e custos ainda aparecem como pendentes porque o motor e as fichas de balanceamento não definem essas regras.
