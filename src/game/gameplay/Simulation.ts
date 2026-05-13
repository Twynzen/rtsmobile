import { BALANCE } from '../data/balance';
import type { MatchState } from '../core/MatchState';

export function fixedUpdate(state: MatchState, dt: number): void {
  state.scrap += state.workers * 1.2 * dt;
  state.energy += Math.max(0, (state.supplyCap - BALANCE.core.supply) / BALANCE.relay.supply) * BALANCE.relay.energyPerSec * dt;

  if (state.soldiers > 0 && state.aiSoldiers > 0) {
    const pressure = state.soldiers / Math.max(1, state.aiSoldiers);
    if (pressure > 1.1) state.aiSoldiers = Math.max(0, state.aiSoldiers - dt * 0.4);
    else state.soldiers = Math.max(0, state.soldiers - dt * 0.3);
  }

  if (state.soldiers > state.aiSoldiers && state.soldiers > 2) {
    state.aiCoreHp = Math.max(0, state.aiCoreHp - dt * 12);
  }
}
