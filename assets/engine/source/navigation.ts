(function () {
  "use strict";

  const DATA = window.EldrathGameData;
  const sceneFrame = document.getElementById("sceneFrame");
  const flow = document.createElement("section");
  flow.id = "eldrathFlow";
  flow.className = "eldrath-flow";
  flow.setAttribute("aria-live", "polite");
  sceneFrame.appendChild(flow);

  const state = {
    screen: "menu",
    modeId: null,
    mapId: null,
    selectedHeroIds: [],
    focusedHeroId: "guerreiro",
    message: "",
    battleState: null,
    battleBusy: false,
    battleError: ""
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function asset(path) { return encodeURI(path); }
  function heroById(id) { return DATA.characters.find(function (hero) { return hero.id === id; }); }
  function enemyById(id) { return DATA.enemies.find(function (enemy) { return enemy.id === id; }); }
  function currentMode() { return DATA.modes[state.modeId]; }
  function currentMap() { return DATA.maps[state.mapId]; }
  function selectedHeroes() { return state.selectedHeroIds.map(heroById).filter(Boolean); }

  function header(title, step) {
    return "<header class='flow-topbar'>" +
      "<button type='button' class='flow-back' data-action='back' aria-label='Voltar à etapa anterior'>VOLTAR</button>" +
      "<div><div class='flow-brand'>ABISMO DE ELDRATH</div><div class='flow-step'>" + esc(step) + "</div></div>" +
      "<h1>" + esc(title) + "</h1>" +
      "</header>";
  }

  function heroSprite(hero, extraClass) {
    return "<div class='hero-sprite" + (hero.spriteCols === 12 ? " cols-12" : "") + " " + (extraClass || "") + "' data-hero-sprite='" + esc(hero.id) + "' aria-label='" + esc(hero.name) + "'></div>";
  }

  function enemySprite(enemy, extraClass) {
    return "<div class='enemy-sprite" + (enemy.spriteCols === 12 ? " cols-12" : "") + (enemy.spriteRows === 16 ? " rows-16" : "") + " " + (extraClass || "") + "' data-enemy-sprite='" + esc(enemy.id) + "' aria-label='" + esc(enemy.name) + "'></div>";
  }

  function image(src, alt, className) {
    return "<img class='" + esc(className || "") + "' src='" + esc(asset(src)) + "' alt='" + esc(alt) + "' loading='lazy'>";
  }

  function skillList(hero) {
    return "<div class='flow-skill-list'>" + hero.skills.map(function (skill) {
      return "<article class='flow-skill'><h4>" + esc(skill.name) + "</h4>" +
        "<p><b>Desbloqueio:</b> " + esc(skill.unlock) + " · <b>Recarga:</b> " + esc(skill.cooldown) + " turnos</p>" +
        "<p><b>Valor/alvo:</b> " + esc(skill.value) + " · " + esc(skill.target) + "</p>" +
        "<p><b>Efeito:</b> " + esc(skill.effect) + "</p>" +
        (skill.note ? "<p><b>Nota:</b> " + esc(skill.note) + "</p>" : "") +
        "</article>";
    }).join("") + "</div>";
  }

  function isTeamValid() {
    return DATA.validateRoster(state.modeId, state.selectedHeroIds).valid;
  }

  function teamMessage() {
    return DATA.validateRoster(state.modeId, state.selectedHeroIds).message;
  }

  function partySlots() {
    const mode = currentMode();
    if (!mode) return "";
    const labels = mode.id === "duelo" ? ["Campeão 1", "Campeão 2"] :
      (mode.id === "raid" ? ["Tank", "Curandeiro", "Dano 1", "Dano 2"] : ["Aventureiro 1", "Aventureiro 2"]);
    const slots = labels.map(function (label, index) {
      const hero = heroById(state.selectedHeroIds[index]);
      if (!hero) return "<div class='flow-party-slot'><b>" + esc(label) + "</b><br>Vazio</div>";
      return "<div class='flow-party-slot filled'><b>" + esc(label) + "</b><br>" + esc(hero.name) +
        " <button type='button' class='flow-small-btn secondary' data-action='remove-hero' data-id='" + esc(hero.id) + "' aria-label='Remover " + esc(hero.name) + "'>×</button></div>";
    }).join("");
    const valid = isTeamValid();
    return "<section class='flow-panel flow-party'><h2 class='flow-section-title'>EQUIPE · " + state.selectedHeroIds.length + "/" + mode.slots + "</h2>" +
      "<div class='flow-party-slots'>" + slots + "</div>" +
      "<div class='flow-validation " + (valid ? "good" : (state.selectedHeroIds.length >= mode.slots ? "bad" : "")) + "'>" + esc(teamMessage()) + "</div></section>";
  }

  function renderModes() {
    const modeList = [DATA.modes.duelo, DATA.modes.raid, DATA.modes.masmorra];
    const cards = modeList.map(function (mode) {
      const map = DATA.maps[mode.mapId];
      return "<article class='flow-card flow-mode-card'>" +
        "<div class='flow-card-head'><h2>" + esc(mode.name) + "</h2><p>" + mode.slots + " personagem(ns) · 30 rodadas" + (mode.id === "masmorra" ? " por estágio" : "") + "</p></div>" +
        "<div class='flow-map-preview'>" + image(map.image, map.name, "") + "</div>" +
        "<div class='flow-mode-copy'>" + esc(mode.description) + "</div>" +
        "<ul class='flow-list'>" + mode.details.map(function (detail) { return "<li>" + esc(detail) + "</li>"; }).join("") + "</ul>" +
        "<div class='flow-mode-copy'><b>Vitória:</b> " + esc(mode.victory) + "<br><b>Derrota/limite:</b> " + esc(mode.defeat) + "<br><b>Cenário:</b> " + esc(mode.hazard) + "</div>" +
        "<div class='flow-mode-foot'><span class='flow-tag'>" + esc(mode.id === "raid" ? "BOSS" : (mode.id === "duelo" ? "1V1" : "CAMPANHA")) + "</span>" +
        "<button type='button' class='flow-btn gold' data-action='select-mode' data-id='" + esc(mode.id) + "'>SELECIONAR</button></div></article>";
    }).join("");
    return header("SELEÇÃO DO MODO", "ETAPA 1 · MODO DE JOGO") +
      "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>ESCOLHA SEU DESAFIO</h2>" +
      "<p class='flow-lead'>Leia as regras, a equipe exigida e as condições antes de entrar na jornada.</p><div class='flow-mode-grid'>" + cards + "</div></div></div>";
  }

  function renderMaps() {
    const mode = currentMode();
    let cards = "";
    if (mode.id === "masmorra") {
      cards = DATA.dungeons.map(function (entry) {
        const map = DATA.maps[entry.mapId];
        if (!map) return "";
        if (!entry.available || !map.available) {
          return "<article class='flow-card flow-map-card is-disabled'><div class='flow-empty'><div class='flow-section-title'>" + esc(entry.title) + "</div><div>EM BREVE</div><p>" + esc(map.description) + "</p><p>Adicione o mapa, seus estágios e um registro em DATA.dungeons para expandir esta lista.</p></div></article>";
        }
        const stages = entry.stageIds.map(function (stageId) {
          const stage = DATA.stages.find(function (item) { return item.id === stageId; });
          return stage ? "Estágio " + stage.id + " · " + stage.title : "";
        }).filter(Boolean).join(" · ");
        return "<article class='flow-card flow-map-card " + (state.mapId === map.id ? "is-selected" : "") + "'>" +
          image(map.image, map.name, "") + "<div class='map-info'><h3>" + esc(entry.title.toUpperCase()) + "</h3>" +
          "<p>" + esc(map.description) + "</p><p class='flow-inline-rule'>" + esc(stages) + "</p>" +
          "<button type='button' class='flow-small-btn' data-action='select-map' data-id='" + esc(map.id) + "'>" + (state.mapId === map.id ? "SELECIONADO" : "SELECIONAR MAPA") + "</button></div></article>";
      }).join("");
    } else {
      const map = DATA.maps[mode.mapId];
      cards = "<article class='flow-card flow-map-card is-selected'>" + image(map.image, map.name, "") +
        "<div class='map-info'><h3>" + esc(map.name.toUpperCase()) + "</h3><p>" + esc(map.description) + "</p>" +
        (mode.id === "raid" ? "<p class='flow-inline-rule'><b>Eldrath, o Devorador:</b> " + esc(enemyById("eldrath").lore) + "</p>" : "") +
        "<button type='button' class='flow-small-btn' data-action='select-map' data-id='" + esc(map.id) + "'>" + (state.mapId === map.id ? "SELECIONADO" : "SELECIONAR MAPA") + "</button></div></article>";
    }
    const selected = state.mapId ? DATA.maps[state.mapId] : null;
    return header("SELEÇÃO DO MAPA", "ETAPA 2 · " + mode.name.toUpperCase()) +
      "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(mode.id === "masmorra" ? "ESCOLHA UMA MASMORRA" : "CENÁRIO DO MODO") + "</h2>" +
      "<p class='flow-lead'>" + esc(mode.id === "masmorra" ? "A Cripta Sombria está disponível. O segundo espaço fica reservado para uma região futura." : "Este modo usa o cenário original indicado abaixo.") + "</p>" +
      "<div class='flow-map-grid'>" + cards + "</div><div class='flow-action-row'><span class='flow-hint'>" + esc(selected ? "Mapa selecionado: " + selected.name : "Selecione um mapa para continuar.") + "</span>" +
      "<button type='button' class='flow-btn gold' data-action='continue-maps' " + (selected && selected.available ? "" : "disabled") + ">CONTINUAR</button></div></div></div>";
  }

  function renderCharacterDetail(hero) {
    if (!hero) return "<aside class='flow-detail'><div class='flow-empty'>Selecione um campeão para ver a descrição completa.</div></aside>";
    const selected = state.selectedHeroIds.indexOf(hero.id) !== -1;
    return "<aside class='flow-detail'>" + heroSprite(hero, "") +
      "<h2>" + esc(hero.name) + "</h2><p class='role-line'>" + esc(hero.role) + "</p>" +
      "<div class='flow-stat-grid'><div class='flow-stat'><b>VIDA</b><span>" + hero.stats.hp + "</span></div><div class='flow-stat'><b>ATAQUE</b><span>" + hero.stats.atk + "</span></div><div class='flow-stat'><b>DEFESA</b><span>" + hero.stats.def + "</span></div><div class='flow-stat'><b>VEL.</b><span>" + hero.stats.speed + "</span></div></div>" +
      "<p class='flow-detail-copy'>" + esc(hero.lore) + "</p><div class='flow-passive'><b>PASSIVA:</b> " + esc(hero.passive) + "</div>" +
      "<h3 class='flow-section-title'>HABILIDADES E DESBLOQUEIOS</h3>" + skillList(hero) +
      "<button type='button' class='flow-btn " + (selected ? "secondary" : "gold") + "' data-action='toggle-hero' data-id='" + esc(hero.id) + "' style='width:100%;margin-top:14px'>" + (selected ? "REMOVER DA EQUIPE" : "ADICIONAR À EQUIPE") + "</button></aside>";
  }

  function renderCharacters() {
    const mode = currentMode();
    const selected = new Set(state.selectedHeroIds);
    const roster = DATA.characters.map(function (hero) {
      const flags = (state.focusedHeroId === hero.id ? " is-focused" : "") + (selected.has(hero.id) ? " is-selected" : "");
      return "<article class='flow-card flow-character-card" + flags + "'>" + heroSprite(hero, "") +
        "<h3>" + esc(hero.name) + "</h3><p>" + esc(hero.role) + "</p>" +
        "<button type='button' class='flow-small-btn secondary' data-action='inspect-hero' data-id='" + esc(hero.id) + "'>VER DETALHES</button></article>";
    }).join("");
    const focus = heroById(state.focusedHeroId) || DATA.characters[0];
    const valid = isTeamValid();
    return header("SELEÇÃO DE PERSONAGENS", "ETAPA 3 · " + mode.name.toUpperCase()) +
      "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>ESCOLHA SEUS CAMPEÕES</h2>" +
      "<p class='flow-lead'>" + (mode.id === "raid" ? "Monte 1 Tank, 1 Curandeiro e 2 personagens de dano. Cada personagem só pode entrar uma vez." : "Escolha " + mode.slots + " personagens diferentes. Consulte atributos e habilidades antes de confirmar.") + "</p>" +
      partySlots() + "<div class='flow-character-layout'><div class='flow-roster'>" + roster + "</div>" + renderCharacterDetail(focus) + "</div>" +
      "<div class='flow-action-row'><span class='flow-hint'>" + esc(teamMessage()) + "</span>" +
      "<button type='button' class='flow-btn gold' data-action='continue-characters' " + (valid ? "" : "disabled") + ">PREPARAR BATALHA</button></div></div></div>";
  }

  function enemyCard(enemy) {
    return "<article class='flow-enemy-card'>" + enemySprite(enemy, "") + "<div><h4>" + esc(enemy.name) + "</h4>" +
      "<p>" + esc(enemy.lore) + "</p><p><b>Habilidade:</b> " + esc(enemy.ability) + "</p><p><b>Comportamento:</b> " + esc(enemy.behavior) + "</p>" +
      "<p class='flow-hint'>VIDA " + enemy.stats.hp + " · ATAQUE " + enemy.stats.atk + " · DEFESA " + enemy.stats.def + " · VEL. " + enemy.stats.speed + (enemy.stats.initiative ? " · INICIATIVA " + enemy.stats.initiative : "") + "</p></div></article>";
  }

  function miniParty() {
    return "<div class='flow-party-mini'>" + selectedHeroes().map(function (hero) {
      return "<div class='mini-hero'>" + heroSprite(hero, "") + "<span>" + esc(hero.name) + "<br>" + esc(hero.role) + "</span></div>";
    }).join("") + "</div>";
  }

  function currentDungeonStages() {
    const entry = DATA.dungeons.find(function (item) { return item.mapId === state.mapId && item.available; });
    return entry ? entry.stageIds.map(function (stageId) { return DATA.stages.find(function (stage) { return stage.id === stageId; }); }).filter(Boolean) : [];
  }

  function stageCards() {
    return currentDungeonStages().map(function (stage) {
      const list = stage.enemyIds.map(function (id) { return enemyCard(enemyById(id)); }).join("");
      return "<article class='flow-stage-card'><h3>ESTÁGIO " + esc(stage.id) + " · " + esc(stage.title.toUpperCase()) + "</h3><div class='flow-stage-enemies'>" + list + "</div></article>";
    }).join("");
  }

  function animationPreview() {
    const first = selectedHeroes()[0];
    const second = selectedHeroes()[1] || first;
    const target = state.modeId === "duelo" ? null : (state.modeId === "raid" ? enemyById("eldrath") : enemyById("guardiao"));
    const duelTarget = selectedHeroes()[1] || selectedHeroes()[0];
    const targetMarkup = target ? enemySprite(target, "demo-target") : heroSprite(duelTarget, "demo-target");
    return "<section class='flow-animation-box'><h3 class='flow-section-title'>TESTAR ANIMAÇÕES</h3><p class='flow-hint'>A animação usa os sprites originais. Combatentes de curta distância avançam, atacam e retornam; o Mago lança a Bola de Fogo em linha reta.</p>" +
      "<div class='flow-animation-controls'>" + selectedHeroes().map(function (hero) {
        return "<button type='button' class='flow-small-btn secondary' data-action='play-preview' data-id='" + esc(hero.id) + "'>ANIMAR " + esc(hero.name.toUpperCase()) + "</button>";
      }).join("") + "</div>" +
      "<div class='flow-animation-scene' id='animation-preview'><div class='demo-unit hero' data-demo-unit='" + esc(first.id) + "'>" + heroSprite(first, "demo-source") + "</div>" +
      (second && second.id !== first.id ? "<div class='demo-unit hero' style='left:29%;transform:scale(.78)' data-demo-unit='" + esc(second.id) + "'>" + heroSprite(second, "") + "</div>" : "") +
      "<div class='demo-unit enemy' data-demo-unit='target'>" + targetMarkup + "</div><span class='demo-label'>" + esc(target ? target.name : duelTarget.name) + "</span></div></section>";
  }

  function renderPreparation() {
    const mode = currentMode();
    const map = currentMap();
    let content = "";
    if (mode.id === "duelo") {
      content = "<section class='flow-panel'><h2 class='flow-section-title'>CONFRONTO</h2>" + miniParty() +
        "<p class='flow-detail-copy'>Dois campeões diferentes disputam a Arena de Areia Negra. Vence quem derrotar o adversário; o limite é de 30 rodadas. Não há XP.</p>" +
        "<div class='flow-risk'>" + esc(mode.hazard) + "</div></section>";
    } else if (mode.id === "raid") {
      const boss = enemyById("eldrath");
      content = "<section class='flow-panel'><h2 class='flow-section-title'>E L D R A T H — O DEVORADOR</h2><p class='flow-detail-copy'>" + esc(boss.lore) + "</p>" + enemyCard(boss) +
        "<div class='flow-risk'><b>PERIGOS CONHECIDOS</b><br>• " + esc(boss.ability) + "<br>• Marca da Cinza: contagem de 2 turnos antes de explodir.<br>• Crias surgem durante o combate e atacam os heróis mais vulneráveis.<br>• Sopro Flamejante: dano em área ligado a fogo e Queimadura.</div>" +
        "<h3 class='flow-section-title' style='margin-top:16px'>EQUIPE</h3>" + miniParty() +
        "<p class='flow-detail-copy'>A composição precisa ter 1 Tank, 1 Curandeiro e 2 personagens de dano. Limite: 30 rodadas. A vitória concede XP.</p></section>";
    } else {
      content = "<section class='flow-panel'><h2 class='flow-section-title'>CAMPANHA · 3 ESTÁGIOS CONSECUTIVOS</h2><p class='flow-detail-copy'>A equipe enfrenta todos os estágios sem voltar à seleção de personagens. A vida é mantida entre lutas: sobreviventes recuperam 15% da vida máxima e personagens derrotados retornam com 25% da vida no estágio seguinte.</p>" +
        stageCards() + "<div class='flow-risk'><b>GUARDIÃO CAÍDO — GOLPE DEVASTADOR</b><br>O ataque é anunciado antes de ser executado, dando tempo para preparar a defesa. Stun cancela o golpe anunciado.</div>" +
        "<p class='flow-detail-copy'>Vitória: concluir os três estágios. Limite: 30 rodadas por estágio. XP de campanha: 1 no estágio 1-1, 2 no 1-2 e 2 no chefe final, conforme a ficha de progressão.</p></section>";
    }
    const prepImage = image(map.image, map.name, "flow-scene-image");
    return header("PREPARAÇÃO DA BATALHA", "ETAPA 4 · REVISE MAPA, EQUIPE E ADVERSÁRIOS") +
      "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(mode.name.toUpperCase()) + " · " + esc(map.name.toUpperCase()) + "</h2>" +
      "<div class='flow-prep-grid'><div>" + prepImage + "<p class='flow-detail-copy'>" + esc(map.description) + "</p>" + miniParty() + "</div><div>" + content + "</div></div>" +
      animationPreview() +
      "<div class='flow-action-row'><span class='flow-hint'>Confira os adversários antes de entrar.</span><button type='button' class='flow-btn gold' data-action='start-battle'>INICIAR BATALHA</button></div></div></div>";
  }

  function normalizeName(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function battleUnitSprite(unit) {
    const hero = DATA.characters.find(function (item) { return normalizeName(item.name) === normalizeName(unit.tipo); });
    if (hero) return heroSprite(hero, "");
    const normalizedType = normalizeName(unit.tipo);
    const enemy = DATA.enemies.find(function (item) {
      return normalizeName(item.name) === normalizedType || (normalizedType === "chefe da raid" && item.id === "eldrath");
    });
    return enemy ? enemySprite(enemy, "") : "<div class='flow-unknown-sprite' aria-hidden='true'>?</div>";
  }

  function battleUnitMarkup(unit, teamIndex, index, total) {
    const teamClass = teamIndex === 0 ? "hero" : "enemy";
    const formation = teamIndex === 0
      ? (total >= 4 ? [[13, 8], [24, 17], [35, 26], [46, 35]] : (total === 2 ? [[24, 10], [38, 23]] : [[30, 15]]))
      : (total === 1 ? [[72, 23]] : (total === 2 ? [[61, 15], [77, 28]] : [[57, 11], [68, 18], [79, 25], [88, 32]]));
    const mobileFormation = teamIndex === 0
      ? (total >= 4 ? [[3, 8], [16, 17], [29, 26], [42, 35]] : (total === 2 ? [[17, 10], [37, 23]] : [[27, 15]]))
      : (total === 1 ? [[69, 23]] : (total === 2 ? [[56, 15], [77, 28]] : [[51, 11], [64, 18], [77, 25], [88, 32]]));
    const [left, depth] = formation[Math.min(index, formation.length - 1)];
    const [mobileLeft] = mobileFormation[Math.min(index, mobileFormation.length - 1)];
    const normalizedType = normalizeName(unit.tipo);
    const isBoss = normalizedType.includes("guardiao") || normalizedType.includes("chefe da raid");
    const isRival = state.modeId === "duelo" && teamIndex === 1;
    const scale = isBoss ? 1.12 : (0.82 + depth * 0.005);
    const hp = Math.max(0, Math.min(100, unit.vidaMaxima ? unit.vida / unit.vidaMaxima * 100 : 0));
    const effects = unit.efeitos.map(function (effect) {
      return esc(effect.nome) + (effect.cargas > 1 ? " ×" + effect.cargas : "") + " (" + effect.turnosRestantes + ")";
    }).join(" · ");
    const classes = "flow-battle-unit " + teamClass + (isRival ? " rival" : "") + (isBoss ? " boss" : "") +
      (unit.ehDaVez ? " is-active" : "") + (!unit.estaVivo ? " is-defeated" : "");
    return "<div class='" + classes + "' style='--unit-left:" + left + "%;--unit-left-mobile:" + mobileLeft +
      "%;--unit-bottom:" + depth + "%;--unit-scale:" + scale + ";--unit-z:" + (4 + Math.round(depth / 10)) + ";--unit-hp:" + hp +
      "%;' data-battle-unit='" + esc(unit.id) + "'>" +
      battleUnitSprite(unit) + "<span class='unit-name'>" + esc(unit.nome) + " · " + unit.vida + "/" + unit.vidaMaxima + " PV</span>" +
      "<span class='unit-hp'><i></i></span>" + (effects ? "<span class='unit-effects'>" + effects + "</span>" : "") + "</div>";
  }

  function battleActionMarkup(action) {
    const needsTarget = action.tipoAlvo === "inimigo" || action.tipoAlvo === "aliado";
    const choices = action.alvosValidos || [];
    const targetSelect = needsTarget ? "<label class='flow-target-label'>Alvo<select data-target-for='" + esc(action.nome) + "'>" +
      choices.map(function (target) { return "<option value='" + esc(target.id) + "'>" + esc(target.nome) + "</option>"; }).join("") +
      "</select></label>" : "";
    const disabled = !action.disponivel || !state.battleState.aguardandoJogador || state.battleBusy || (needsTarget && choices.length === 0);
    const reason = action.motivo || (choices.length === 0 && needsTarget ? "Nenhum alvo válido." : action.recargaRestante ? "Recarga: " + action.recargaRestante + " turno(s)." : "");
    return "<article class='flow-action-card'><div><h4>" + esc(action.nome) + "</h4><p>" + esc(action.descricao) + "</p>" +
      (reason ? "<span class='flow-action-reason'>" + esc(reason) + "</span>" : "") + "</div>" + targetSelect +
      "<button type='button' class='flow-small-btn' data-action='execute-battle-action' data-skill='" + esc(action.nome) + "' " + (disabled ? "disabled" : "") + ">USAR</button></article>";
  }

  function renderBattle() {
    const mode = currentMode();
    const map = currentMap();
    const engineState = state.battleState;
    const stageText = engineState && engineState.estagio ? " · ESTÁGIO " + engineState.estagio.atual + "/" + engineState.estagio.total : "";
    const statusText = state.battleError ? "ERRO: " + state.battleError : (!engineState ? "Iniciando o motor de combate…" :
      (engineState.resultado ? engineState.resultado.motivo : (state.battleBusy ? "Resolvendo a ação…" :
        (!engineState.aguardandoJogador ? "A máquina está executando seus turnos…" : "Sua vez: escolha uma ação."))));
    const unitMarkup = engineState ? engineState.equipes.map(function (team, teamIndex) {
      return team.membros.map(function (unit, index) { return battleUnitMarkup(unit, teamIndex, index, team.membros.length); }).join("");
    }).join("") : "";
    const warnings = engineState && engineState.avisos.length ? "<div class='flow-battle-warnings'>" + engineState.avisos.map(function (warning) { return "<p>" + esc(warning) + "</p>"; }).join("") + "</div>" : "";
    const actions = engineState && engineState.aguardandoJogador && window.EldrathGameRuntime ? window.EldrathGameRuntime.getActions() : [];
    const actionPanel = engineState && engineState.resultado ? "<div class='flow-result'><h3>" + esc(engineState.resultado.vencedor || "Empate") + "</h3><p>" + esc(engineState.resultado.motivo) + "</p></div>" :
      (actions.length ? "<div class='flow-action-list'>" + actions.map(battleActionMarkup).join("") + "</div>" : "<p class='flow-detail-copy'>" + esc(statusText) + "</p>");
    const recentEvents = window.EldrathGameRuntime ? window.EldrathGameRuntime.getEvents().slice(-9).reverse() : [];
    const eventLog = recentEvents.length ? "<ol class='flow-combat-log'>" + recentEvents.map(function (item) {
      return "<li class='event-" + esc(item.tipo) + "'><span>R" + item.rodada + "</span> " + esc(item.mensagem) + "</li>";
    }).join("") + "</ol>" : "<p class='flow-hint'>O registro do combate aparecerá aqui.</p>";
    return header("BATALHA", "ETAPA 5 · " + esc(mode.name.toUpperCase()) + stageText) +
      "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(map.name.toUpperCase()) + " · RODADA " + (engineState ? engineState.rodada : "—") + "</h2>" +
      "<div class='flow-battle-board is-isometric' id='battle-board' data-map='" + esc(map.id) + "'>" + image(map.image, map.name, "board-bg") + unitMarkup +
      "<div class='flow-battle-notice " + (engineState && engineState.resultado ? "result-notice" : "") + "'>" + esc(statusText) + "</div>" +
      (engineState && engineState.avisos.length ? "<div class='flow-battle-warnings on-board'>" + engineState.avisos.slice(0, 3).map(function (warning) { return "<p>" + esc(warning) + "</p>"; }).join("") + "</div>" : "") +
      "</div><div class='flow-combat-layout'><section class='flow-panel'><h2 class='flow-section-title'>AÇÕES</h2>" + actionPanel +
      "</section><section class='flow-panel'><h2 class='flow-section-title'>REGISTRO DO COMBATE</h2>" + eventLog + "</section></div>" +
      warnings + "<div class='flow-action-row'><button type='button' class='flow-btn secondary' data-action='back-preparation'>VOLTAR À PREPARAÇÃO</button><button type='button' class='flow-btn' data-action='back-menu'>VOLTAR AO MENU</button></div></div></div>";
  }

  function hydrateSprites(root) {
    root.querySelectorAll("[data-hero-sprite]").forEach(function (node) {
      const hero = heroById(node.getAttribute("data-hero-sprite"));
      if (hero) window.EldrathCombatAnimations.setFrame(node, hero, 0, 0);
    });
    root.querySelectorAll("[data-enemy-sprite]").forEach(function (node) {
      const enemy = enemyById(node.getAttribute("data-enemy-sprite"));
      if (!enemy) return;
      node.style.backgroundImage = "url('" + asset(enemy.sprite) + "')";
      node.style.backgroundSize = (enemy.spriteCols * 100) + "% " + (enemy.spriteRows * 100) + "%";
      node.style.backgroundPosition = "0 0";
    });
  }

  function render() {
    if (state.screen === "menu") {
      flow.classList.remove("is-open");
      sceneFrame.classList.remove("navigation-active");
      return;
    }
    sceneFrame.classList.add("navigation-active");
    flow.classList.add("is-open");
    let markup = "";
    if (state.screen === "modes") markup = renderModes();
    if (state.screen === "maps") markup = renderMaps();
    if (state.screen === "characters") markup = renderCharacters();
    if (state.screen === "preparation") markup = renderPreparation();
    if (state.screen === "battle") markup = renderBattle();
    flow.innerHTML = markup;
    hydrateSprites(flow);
  }

  function goBack() {
    state.message = "";
    if (state.screen === "modes") state.screen = "menu";
    else if (state.screen === "maps") state.screen = "modes";
    else if (state.screen === "characters") state.screen = "maps";
    else if (state.screen === "preparation") state.screen = "characters";
    else if (state.screen === "battle") state.screen = "preparation";
    render();
  }

  function toggleHero(id) {
    const mode = currentMode();
    if (!mode) return;
    const current = state.selectedHeroIds.indexOf(id);
    if (current !== -1) {
      state.selectedHeroIds.splice(current, 1);
      state.message = "";
    } else if (state.selectedHeroIds.length >= mode.slots) {
      state.message = "A equipe já tem o máximo de personagens para este modo.";
    } else {
      state.selectedHeroIds.push(id);
      state.message = "";
    }
    render();
  }

  function buildBattleConfig() {
    const mode = currentMode();
    const map = currentMap();
    return {
      mode: mode.id,
      modeName: mode.name,
      map: { id: map.id, name: map.name, image: map.image },
      characters: selectedHeroes().map(function (hero) { return JSON.parse(JSON.stringify(hero)); }),
      enemies: mode.id === "duelo" ? [] : (mode.id === "raid" ? [enemyById("eldrath")] : currentDungeonStages()[0].enemyIds.map(enemyById)),
      stages: mode.id === "masmorra" ? currentDungeonStages().map(function (stage) { return { id: stage.id, title: stage.title, enemyIds: stage.enemyIds.slice() }; }) : [],
      rules: { maxRounds: 30, xp: mode.id === "duelo" ? 0 : (mode.id === "raid" ? 5 : null), xpByStage: mode.id === "masmorra" ? { "1-1": 1, "1-2": 2, "1-3": 2 } : {} }
    };
  }

  function beginBattle() {
    if (!isTeamValid() || !currentMap()) return;
    state.screen = "battle";
    state.battleState = null;
    state.battleBusy = false;
    state.battleError = "";
    render();
    const config = buildBattleConfig();
    window.dispatchEvent(new CustomEvent("eldrath:battle:requested", { detail: config }));
  }

  function runAnimation(heroId, preview, actorId?, targetId?) {
    const hero = heroById(heroId);
    if (!hero) return;
    const root = preview ? document.getElementById("animation-preview") : document.getElementById("battle-board");
    if (!root) return;
    let source;
    let target;
    if (preview) {
      source = root.querySelector("[data-demo-unit='" + hero.id + "'] [data-hero-sprite]");
      target = root.querySelector(".demo-unit.enemy .demo-target") || root.querySelector(".demo-unit.enemy [data-hero-sprite]");
    } else {
      const units = Array.from(root.querySelectorAll("[data-battle-unit]"));
      const sourceUnit = units.find(function (node) { return node.getAttribute("data-battle-unit") === actorId; });
      const targetUnit = units.find(function (node) { return node.getAttribute("data-battle-unit") === targetId; });
      source = sourceUnit && sourceUnit.querySelector(".hero-sprite");
      target = targetUnit && targetUnit.querySelector(".hero-sprite, .enemy-sprite");
    }
    if (source && target) return window.EldrathCombatAnimations.play(hero.id, source, target);
    return Promise.resolve(false);
  }

  function currentActor() {
    if (!state.battleState || !state.battleState.idDaVez) return null;
    for (let teamIndex = 0; teamIndex < state.battleState.equipes.length; teamIndex += 1) {
      const unit = state.battleState.equipes[teamIndex].membros.find(function (item) { return item.id === state.battleState.idDaVez; });
      if (unit) return { unit: unit, teamIndex: teamIndex };
    }
    return null;
  }

  function defaultOpponent(actor) {
    if (!actor || !state.battleState) return null;
    const otherTeam = state.battleState.equipes[actor.teamIndex === 0 ? 1 : 0];
    return otherTeam && otherTeam.membros.find(function (unit) { return unit.estaVivo; });
  }

  async function animateBattleActor(actorId, targetId) {
    if (!state.battleState) return;
    const units = state.battleState.equipes.flatMap(function (team) { return team.membros; });
    const actor = units.find(function (unit) { return unit.id === actorId; });
    if (!actor) return;
    const hero = DATA.characters.find(function (item) { return normalizeName(item.name) === normalizeName(actor.tipo); });
    const target = units.find(function (unit) { return unit.id === targetId; }) || null;
    if (hero) {
      const fallbackTarget = target || defaultOpponent(currentActor());
      if (fallbackTarget) await runAnimation(hero.id, false, actor.id, fallbackTarget.id);
      return;
    }
    const board = document.getElementById("battle-board");
    if (!board || !window.EldrathCombatAnimations.playEnemy) return;
    const nodes = Array.from(board.querySelectorAll("[data-battle-unit]"));
    const sourceUnit = nodes.find(function (node) { return node.getAttribute("data-battle-unit") === actor.id; });
    const targetUnit = target && nodes.find(function (node) { return node.getAttribute("data-battle-unit") === target.id; });
    const source = sourceUnit && sourceUnit.querySelector(".hero-sprite, .enemy-sprite");
    const targetSprite = targetUnit && targetUnit.querySelector(".hero-sprite, .enemy-sprite");
    if (source && targetSprite) await window.EldrathCombatAnimations.playEnemy(source, targetSprite);
  }

  async function advanceMachineTurns() {
    const runtime = window.EldrathGameRuntime;
    if (!runtime) return;
    state.battleBusy = true;
    render();
    try {
      while (state.battleState && !state.battleState.aguardandoJogador && !state.battleState.resultado) {
        const actor = currentActor();
        const target = defaultOpponent(actor);
        const actorId = actor && actor.unit.id;
        const targetId = target && target.id;
        state.battleState = runtime.advanceAI();
        render();
        await animateBattleActor(actorId, targetId);
        await new Promise<void>(function (resolve) { window.setTimeout(resolve, 230); });
      }
    } catch (error) {
      state.battleError = error.message || String(error);
    }
    state.battleBusy = false;
    render();
  }

  async function executeBattleAction(skillName) {
    if (state.battleBusy || !window.EldrathGameRuntime || !state.battleState) return;
    const runtime = window.EldrathGameRuntime;
    const actor = currentActor();
    const action = runtime.getActions().find(function (item) { return item.nome === skillName; });
    if (!actor || !action || !action.disponivel) return;
    const selector = Array.from(flow.querySelectorAll("[data-target-for]"))
      .find(function (node) { return node.getAttribute("data-target-for") === skillName; });
    const targetId = selector ? (selector as HTMLSelectElement).value : null;
    state.battleBusy = true;
    state.battleError = "";
    render();
    try {
      const chosenTarget = (action.alvosValidos || []).find(function (target) { return target.id === targetId; });
      await animateBattleActor(actor.unit.id, chosenTarget ? chosenTarget.id : (defaultOpponent(actor) || {}).id);
      state.battleState = runtime.execute(skillName, targetId);
      render();
      if (!state.battleState.aguardandoJogador && !state.battleState.resultado) {
        await advanceMachineTurns();
        return;
      }
    } catch (error) {
      state.battleError = error.message || String(error);
    }
    state.battleBusy = false;
    render();
  }

  async function runTeamAnimations() {
    const heroes = selectedHeroes();
    for (let i = 0; i < heroes.length; i += 1) {
      const root = document.getElementById("battle-board");
      const unit = root && Array.from(root.querySelectorAll("[data-battle-unit]"))
        .find(function (node) { return node.querySelector("[data-hero-sprite='" + heroes[i].id + "']"); });
      const opponent = root && root.querySelector(".flow-battle-unit.enemy .hero-sprite, .flow-battle-unit.enemy .enemy-sprite");
      if (unit && opponent) await runAnimation(heroes[i].id, false, unit.getAttribute("data-battle-unit"), opponent.closest("[data-battle-unit]").getAttribute("data-battle-unit"));
    }
  }

  flow.addEventListener("click", function (event:MouseEvent) {
    const button = (event.target as Element | null)?.closest("[data-action]") as HTMLElement | null;
    if (!button) return;
    const action = button.getAttribute("data-action");
    const id = button.getAttribute("data-id");

    if (action === "back") { goBack(); return; }
    if (action === "back-menu") { state.screen = "menu"; render(); return; }
    if (action === "back-preparation") { state.screen = "preparation"; render(); return; }
    if (action === "select-mode") {
      state.modeId = id;
      state.mapId = null;
      state.selectedHeroIds = [];
      state.focusedHeroId = "guerreiro";
      state.screen = "maps";
      render();
      return;
    }
    if (action === "select-map") {
      const map = DATA.maps[id];
      if (map && map.available) { state.mapId = id; state.message = ""; render(); }
      return;
    }
    if (action === "continue-maps") {
      if (currentMap() && currentMap().available) { state.screen = "characters"; render(); }
      return;
    }
    if (action === "inspect-hero") { state.focusedHeroId = id; render(); return; }
    if (action === "toggle-hero") { toggleHero(id); return; }
    if (action === "remove-hero") { toggleHero(id); return; }
    if (action === "continue-characters") {
      if (isTeamValid()) { state.screen = "preparation"; render(); }
      return;
    }
    if (action === "play-preview") { runAnimation(id, true); return; }
    if (action === "start-battle") { beginBattle(); return; }
    if (action === "execute-battle-action") { executeBattleAction(button.getAttribute("data-skill")); return; }
    if (action === "play-team") { runTeamAnimations(); }
  });

  window.addEventListener("eldrath:battle:started", function (event:Event) {
    state.battleState = (event as CustomEvent).detail.state;
    state.battleError = "";
    render();
    if (!state.battleState.aguardandoJogador && !state.battleState.resultado) advanceMachineTurns();
  });

  window.addEventListener("eldrath:battle:error", function (event:Event) {
    state.battleError = (event as CustomEvent).detail.message || "Não foi possível iniciar a batalha.";
    state.battleBusy = false;
    render();
  });

  document.addEventListener("click", function (event:MouseEvent) {
    const target = event.target as Element | null;
    const play = target && target.closest("#btnPlay");
    if (!play) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    state.screen = "modes";
    render();
  }, true);

  window.EldrathNavigation = {
    getState: function () {
      return { screen: state.screen, modeId: state.modeId, mapId: state.mapId, selectedHeroIds: state.selectedHeroIds.slice(), battleState: state.battleState };
    },
    getBattleConfig: buildBattleConfig,
    openModes: function () { state.screen = "modes"; render(); }
  };
}());
