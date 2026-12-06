import type { CharacterData, CharacterId } from "../data/game-data.js";

export interface EldrathCombatAnimationAPI {
  play(heroId: CharacterId, source: HTMLElement, target: HTMLElement | null): Promise<boolean>;
  playEnemy(source: HTMLElement, target: HTMLElement): Promise<boolean>;
  createSprite(hero: CharacterData, className?: string): HTMLDivElement;
  setFrame(node: HTMLElement, hero: CharacterData, row: number, column: number): void;
}

(function () {
  "use strict";

  const DATA = window.EldrathGameData;
  const byId = new Map(DATA.characters.map(function (hero) { return [hero.id, hero] as const; }));

  function setFrame(node:HTMLElement, hero:CharacterData, row:number, column:number):void {
    const cols = hero.spriteCols || 6;
    const rows = hero.spriteRows || 8;
    node.style.backgroundImage = "url('" + encodeURI(hero.sprite) + "')";
    node.style.backgroundSize = (cols * 100) + "% " + (rows * 100) + "%";
    node.style.backgroundPosition = (cols === 1 ? 0 : column / (cols - 1) * 100) + "% " + (rows === 1 ? 0 : row / (rows - 1) * 100) + "%";
  }

  function animateFrames(node:HTMLElement, hero:CharacterData, row:number, count:number, interval:number):() => void {
    let frame = 0;
    setFrame(node, hero, row, frame);
    const timer = window.setInterval(function () {
      frame = (frame + 1) % Math.max(1, count);
      setFrame(node, hero, row, frame);
    }, interval || 90);
    return function () {
      window.clearInterval(timer);
      setFrame(node, hero, 0, 0);
    };
  }

  function getStage(source:Element | null, target:Element | null):HTMLElement | null {
    const stage = (source && source.closest(".flow-animation-scene, .flow-battle-board")) ||
      (target && target.closest(".flow-animation-scene, .flow-battle-board"));
    return stage instanceof HTMLElement ? stage : null;
  }

  function placeEffect(stage:HTMLElement | null, target:Element | null, className:string):HTMLSpanElement | null {
    if (!stage || !target) return null;
    const stageRect = stage.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const effect = document.createElement("span");
    effect.className = className;
    effect.style.left = (targetRect.left - stageRect.left + targetRect.width / 2 - 30) + "px";
    effect.style.top = (targetRect.top - stageRect.top + targetRect.height / 2 - 30) + "px";
    stage.appendChild(effect);
    window.setTimeout(function () { effect.remove(); }, 1100);
    return effect;
  }

  function animateProjectile(stage:HTMLElement | null, source:HTMLElement | null, target:HTMLElement | null):Promise<void> {
    return new Promise<void>(function (resolve) {
      if (!stage || !source || !target) { resolve(); return; }
      const stageRect = stage.getBoundingClientRect();
      const fromRect = source.getBoundingClientRect();
      const toRect = target.getBoundingClientRect();
      const fromX = fromRect.left - stageRect.left + fromRect.width * 0.68;
      const fromY = fromRect.top - stageRect.top + fromRect.height * 0.36;
      const toX = toRect.left - stageRect.left + toRect.width * 0.47;
      const toY = toRect.top - stageRect.top + toRect.height * 0.43;
      const fireball = document.createElement("span");
      fireball.className = "effect-fireball";
      fireball.style.left = (fromX - 12) + "px";
      fireball.style.top = (fromY - 12) + "px";
      stage.appendChild(fireball);
      const movement = fireball.animate([
        { transform: "translate(0, 0) scale(.72)" },
        { transform: "translate(" + (toX - fromX) + "px, " + (toY - fromY) + "px) scale(1.2)" }
      ], { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 350 : 760, easing: "linear", fill: "forwards" });
      movement.onfinish = function () {
        fireball.remove();
        placeEffect(stage, target, "effect-impact");
        resolve();
      };
      movement.oncancel = function () { fireball.remove(); resolve(); };
    });
  }

  async function play(heroId:CharacterId, source:HTMLElement, target:HTMLElement | null):Promise<boolean> {
    const hero = byId.get(heroId);
    if (!hero || !source) return false;
    const stage = getStage(source, target);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 350 : 880;

    if (hero.id === "mago") {
      const stopFrames = animateFrames(source, hero, 2, Math.min(6, hero.spriteCols), 95);
      await new Promise<void>(function (resolve) { window.setTimeout(resolve, reduced ? 90 : 230); });
      await animateProjectile(stage, source, target);
      stopFrames();
      return true;
    }

    const targetUnit = target && target.closest(".flow-battle-unit, .demo-unit");
    const targetIsAlly = targetUnit instanceof HTMLElement && targetUnit.classList.contains("hero");
    if (hero.id === "curandeiro" && targetIsAlly) {
      const stopFrames = animateFrames(source, hero, 2, Math.min(6, hero.spriteCols), 115);
      await new Promise<void>(function (resolve) { window.setTimeout(resolve, reduced ? 180 : 420); });
      let ally = null;
      if (stage) {
        const allies = Array.from(stage.querySelectorAll(".flow-battle-unit.hero .hero-sprite, .demo-unit.hero .hero-sprite"));
        ally = target && allies.includes(target) ? target : source;
      }
      placeEffect(stage, ally, "effect-heal");
      await new Promise<void>(function (resolve) { window.setTimeout(resolve, reduced ? 120 : 380); });
      stopFrames();
      return true;
    }

    const stopFrames = animateFrames(source, hero, 1, Math.min(6, hero.spriteCols), 82);
    let offset = 190;
    if (target) {
      const sourceRect = source.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const delta = targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2;
      const direction = delta >= 0 ? 1 : -1;
      offset = direction * Math.max(70, Math.min(460, Math.abs(delta) - targetRect.width * 0.45));
    }
    const motion = source.animate([
      { transform: "translateX(0)" },
      { transform: "translateX(" + offset + "px)" , offset: .58 },
      { transform: "translateX(0)" }
    ], { duration: duration, easing: "cubic-bezier(.2,.72,.22,1)" });
    await new Promise<void>(function (resolve) { window.setTimeout(function () { placeEffect(stage, target, "effect-slash"); resolve(); }, reduced ? 90 : duration * .48); });
    await motion.finished.catch(function () {});
    stopFrames();
    return true;
  }

  async function playEnemy(source:HTMLElement, target:HTMLElement):Promise<boolean> {
    if (!source || !target) return false;
    const stage = getStage(source, target);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sourceRect = source.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const delta = targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2;
    const offset = (delta >= 0 ? 1 : -1) * Math.max(42, Math.min(280, Math.abs(delta) - targetRect.width * .4));
    const movement = source.animate([
      { transform: "translateX(0)" },
      { transform: "translateX(" + offset + "px)" },
      { transform: "translateX(0)" }
    ], { duration: reduced ? 300 : 620, easing: "cubic-bezier(.2,.72,.22,1)" });
    await new Promise<void>(function (resolve) { window.setTimeout(function () { placeEffect(stage, target, "effect-impact"); resolve(); }, reduced ? 100 : 300); });
    await movement.finished.catch(function () {});
    return true;
  }

  function createSprite(hero:CharacterData, className = "hero-sprite"):HTMLDivElement {
    const sprite = document.createElement("div");
    sprite.className = className + (hero.spriteCols === 12 ? " cols-12" : "");
    setFrame(sprite, hero, 0, 0);
    return sprite;
  }

  window.EldrathCombatAnimations = { play: play, playEnemy: playEnemy, createSprite: createSprite, setFrame: setFrame };
}());
