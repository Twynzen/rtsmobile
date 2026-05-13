import type { MatchState } from '../core/MatchState';

let timer = 0;

export function updateAi(state: MatchState, dt: number): void {
  timer += dt;
  if (timer < 2) return;
  timer = 0;

  if (state.aiSoldiers < 6) {
    state.aiSoldiers += 1;
  }
}
