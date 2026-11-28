import { app } from '../app/state.js';
import { topOverlay } from '../ui/overlays.js';
import { menuMove, menuAdjust, menuTab } from '../ui/menuNav.js';

const DIR = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
const TEXT = /^(text|search|email|password|number|url|tel)$/;
const TAB = { q: -1, e: 1, PageUp: -1, PageDown: 1 }; // pestañas, como LB/RB del mando
const isTyping = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

/**
 * Flechas en los menús (fuera de la partida): mueven el foco por la pantalla igual que el mando;
 * Q/E o RePág/AvPág cambian de pestaña como LB/RB.
 * En un campo de texto, izquierda y derecha siguen moviendo el cursor; en un deslizador, lo cambian.
 */
export function bindKeyboardMenu() {
  addEventListener('keydown', (e) => {
    const dir = DIR[e.key];
    const tab = TAB[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if ((!dir && !tab) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (app.screen === 'play' || app.screen === 'countdown' || !topOverlay()) return;
    const el = document.activeElement;
    if (tab) { if (!isTyping(el)) { e.preventDefault(); menuTab(tab); } return; }
    const horizontal = dir === 'left' || dir === 'right';
    if (horizontal && el && ((el.tagName === 'INPUT' && TEXT.test(el.type)) || el.tagName === 'TEXTAREA')) return;
    e.preventDefault();
    if (horizontal && el && (el.type === 'range' || el.tagName === 'SELECT')) menuAdjust(dir === 'left' ? -1 : 1);
    else menuMove(dir);
  });
}
