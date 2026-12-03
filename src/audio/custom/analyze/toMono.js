/** Mezcla los canales de un AudioBuffer en uno (media), para analizarlo. */
export function toMono(buffer) {
  const n = buffer.numberOfChannels, len = buffer.length;
  if (n === 1) return buffer.getChannelData(0);
  const out = new Float32Array(len);
  for (let c = 0; c < n; c++) {
    const d = buffer.getChannelData(c);
    for (let i = 0; i < len; i++) out[i] += d[i] / n;
  }
  return out;
}
