import { runaById } from '../runas/index.js';
import { talismanIcon } from './icons/talismanIcons.js';
import { esc } from './esc.js';

/** Tarjeta de runa: icono, nombre, cuándo se usa y qué hace. extra: botón o precio de debajo. */
export function runaCard(id, { extra = '', attrs = '', tag = 'div' } = {}) {
  const r = runaById(id);
  return `<${tag} class="ft frune${r.arcane ? ' arcane' : ''}" style="--tc:${r.color}" ${attrs}><span class="ft-ico">${talismanIcon(r.icon)}</span>
    <span class="ft-text"><b class="ft-name">${esc(r.name)}</b><small class="ft-rar">${r.arcane ? 'Runa arcana' : 'Runa'} · ${r.when === 'round' ? 'se usa jugando' : 'se usa entre rondas'}</small>
    <small class="ft-desc">${esc(r.desc)}</small></span>${extra}</${tag}>`;
}
