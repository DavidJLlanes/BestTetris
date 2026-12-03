import { $ } from '../../../util/dom.js';

/** Abre el selector de archivos (uno o varios) y devuelve los elegidos (vacío si se cancela). */
export function pickFiles({ multiple }) {
  const input = $('mm-file');
  input.multiple = multiple;
  input.value = '';
  return new Promise((resolve) => {
    input.onchange = () => resolve([...(input.files || [])]);
    input.click();
  });
}
