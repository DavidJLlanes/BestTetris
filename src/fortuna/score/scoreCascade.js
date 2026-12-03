import { lineValues, extraValues } from './playValues.js';
import { describePlay } from './describePlay.js';
import { applyEffect } from './applyEffect.js';
import { modSteps } from './modSteps.js';
import { sealSteps } from './sealSteps.js';
import { MODS } from '../config/mods.js';
import { BLOCK_PTS } from '../config/plays.js';
import { talismanById } from '../talismans/index.js';
import { playContext } from './playContext.js';
import { EDICIONES } from '../config/ediciones.js';

const snap = (acc) => ({ pts: acc.pts, mult: Math.round(acc.mult * 100) / 100 });

/** De quién toma el efecto un talismán: de sí mismo, del de su derecha (copy right) o del primero (copy first). */
function copySource(owned, slot, def) {
  if (!def.copy) return owned[slot];
  const o = def.copy === 'right' ? owned[slot + 1] : owned[0];
  return o && !o.def.copy && o !== owned[slot] ? o : null;
}

/**
 * Cuenta una jugada paso a paso, como se enseña en pantalla: nombre y valores base, bloques,
 * jugadas extra, piezas mejoradas y talismanes (de izquierda a derecha). Función pura salvo el
 * estado propio de los talismanes que crecen (t.v). state: { levels, talismans, coins, left,
 * deckSize, mute, noSimple, noMods, rng }. Devuelve { name, steps, pts, mult, total, coins, breaks,
 * runas, levelUps } (runas y niveles que dan los sellos azul y violeta).
 */
export function scoreCascade(play, state) {
  const lv = (id) => state.levels[id] || 1;
  const blocked = state.noSimple === true ? ['simple'] : state.noSimple || []; // El Exigente y La Corona
  const base = blocked.includes(play.kind) ? { pts: 0, mult: 0 } : lineValues(play.kind, lv(play.kind));
  const acc = { pts: base.pts, mult: base.mult, coins: 0, runas: 0, levelUps: [] };
  const name = describePlay(play);
  const steps = [{ kind: 'base', label: name, ...snap(acc) }];
  if (base.pts) {
    acc.pts += play.cells.length * BLOCK_PTS;
    steps.push({ kind: 'blocks', label: `+${play.cells.length * BLOCK_PTS} puntos · ${play.cells.length} bloques`, ...snap(acc) });
  }
  const extras = [['color', play.color], ['giro', play.spin], ['escalera', play.streak > 0], ['limpio', play.clean]];
  for (const [id, on] of extras) {
    if (!on || !base.pts) continue;
    const label = applyEffect(acc, extraValues(id, lv(id), play.streak));
    steps.push({ kind: 'extra', id, label, ...snap(acc) });
  }
  const owned = state.talismans.map((t) => ({ t, def: talismanById(t.id) })).filter((o) => o.def);
  const has = (flag) => owned.some((o, i) => i >= (state.mute || 0) && o.def[flag]);
  const breaks = [];
  if (base.pts && !state.noMods) { // El Llano apaga mejoras y sellos
    for (const s of modSteps(play, { echo: has('echo'), unbreakable: has('unbreakable'), rng: state.rng })) {
      const label = applyEffect(acc, s.effect);
      if (s.breaks) breaks.push(s.card);
      steps.push({ kind: 'mod', mod: s.mod, label: `${MODS[s.mod].name}: ${label}${s.breaks ? ' · ¡se rompe!' : ''}`, breaks: !!s.breaks, ...snap(acc) });
    }
    steps.push(...sealSteps(play, acc));
  }
  const boost = state.boost || { x: 1, round: 0 };
  if (base.pts && boost.round) steps.push({ kind: 'runa', label: applyEffect(acc, { mult: boost.round }), ...snap(acc) });
  const ctx = playContext(play, state);
  owned.forEach(({ t, def }, slot) => {
    if (slot < (state.mute || 0) || !base.pts) return;
    const src = copySource(owned, slot, def); // Espejo y Gemelo usan el efecto de otro
    const edition = t.ed && EDICIONES[t.ed] && EDICIONES[t.ed].effect;
    const withEdition = () => { if (edition) steps.push({ kind: 'talisman', slot, id: def.id, ed: t.ed, label: `${EDICIONES[t.ed].name}: ${applyEffect(acc, edition)}`, ...snap(acc) }); };
    if (!src) { withEdition(); return; }
    const times = owned[slot + 1] && owned[slot + 1].def.retrigger && slot + 1 >= (state.mute || 0) ? 2 : 1; // Resonancia a su derecha
    for (let k = 0; k < times; k++) {
      const e = src.def.apply(ctx, src.t);
      if (!e) break;
      const label = applyEffect(acc, e);
      if (label) steps.push({ kind: 'talisman', slot, id: def.id, label: k ? `${label} · otra vez` : label, ...snap(acc) });
    }
    withEdition();
  });
  if (base.pts && boost.x > 1) steps.push({ kind: 'runa', label: `Eco rúnico: ${applyEffect(acc, { x: boost.x })}`, ...snap(acc) });
  const total = Math.round(acc.pts * acc.mult);
  return { name, steps, pts: acc.pts, mult: Math.round(acc.mult * 100) / 100, total, coins: acc.coins, breaks, runas: acc.runas, levelUps: acc.levelUps };
}
