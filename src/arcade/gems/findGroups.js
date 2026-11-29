import { COLS, TOTAL } from '../../config/board.js';
import { GEMS } from './config.js';

/** Grupos de gemas del mismo color unidas por un lado, con al menos min gemas. Cada grupo: [[x, y], ...]. */
export function findGroups(board, min = GEMS.minGroup) {
  const seen = new Set(), groups = [];
  for (let y = 0; y < TOTAL; y++) for (let x = 0; x < COLS; x++) {
    const t = board[y][x];
    if (!t || GEMS.skip.has(t) || seen.has(y * COLS + x)) continue;
    const group = [], stack = [[x, y]];
    seen.add(y * COLS + x);
    while (stack.length) {
      const [cx, cy] = stack.pop();
      group.push([cx, cy]);
      for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= TOTAL || seen.has(ny * COLS + nx) || board[ny][nx] !== t) continue;
        seen.add(ny * COLS + nx);
        stack.push([nx, ny]);
      }
    }
    if (group.length >= min) groups.push(group);
  }
  return groups;
}
