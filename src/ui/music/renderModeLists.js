import { app } from '../../app/state.js';
import { MODES } from '../../modes/registry.js';
import { MUSIC_LISTS } from '../../config/music/lists.js';
import { defaultListFor } from '../../config/music/modeLists.js';
import { saveSettings } from '../../storage/settings.js';

const PLAY_LISTS = MUSIC_LISTS.filter((l) => l.play);
const ROWS = () => [...MODES.filter((m) => m.id !== 'tutorial').map((m) => ({ id: m.id, name: m.name, mode: m })), { id: 'versus', name: '2 jugadores', mode: { id: 'versus' } }];

/** Un desplegable por modo para elegir su lista de canciones. */
export function renderModeLists(box) {
  box.replaceChildren(...ROWS().map(({ id, name, mode }) => {
    const label = document.createElement('label');
    label.className = 'mu-mode';
    const sel = document.createElement('select');
    const def = PLAY_LISTS.find((l) => l.id === defaultListFor(mode));
    sel.append(new Option(`De serie · ${def ? def.short : 'flujo'}`, ''));
    PLAY_LISTS.forEach((l) => sel.append(new Option(l.short[0].toUpperCase() + l.short.slice(1), l.id)));
    sel.value = app.settings.modeLists[id] || '';
    sel.addEventListener('input', () => {
      if (sel.value) app.settings.modeLists[id] = sel.value; else delete app.settings.modeLists[id];
      saveSettings(app.settings);
    });
    const span = document.createElement('span');
    span.textContent = name;
    label.append(span, sel);
    return label;
  }));
}
