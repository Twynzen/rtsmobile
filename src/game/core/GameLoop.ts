import { initialState } from './MatchState';
import { createScene } from '../render/SceneApp';
import { fixedUpdate } from '../gameplay/Simulation';
import { updateAi } from '../ai/SkirmishAI';
import { BALANCE } from '../data/balance';

export function createGame(root: HTMLElement, hud: HTMLElement) {
  const scene = createScene(root);
  const state = initialState();
  let running = false;
  let previous = 0;

  const trainWorker = () => {
    if (state.scrap >= BALANCE.worker.costScrap && state.supplyUsed < state.supplyCap) {
      state.scrap -= BALANCE.worker.costScrap;
      state.workers += 1;
      state.supplyUsed += 1;
    }
  };

  const trainSoldier = () => {
    if (state.scrap >= BALANCE.soldier.costScrap && state.energy >= BALANCE.soldier.costEnergy && state.supplyUsed < state.supplyCap) {
      state.scrap -= BALANCE.soldier.costScrap;
      state.energy -= BALANCE.soldier.costEnergy;
      state.soldiers += 1;
      state.supplyUsed += 1;
    }
  };

  const buildRelay = () => {
    if (state.scrap >= BALANCE.relay.costScrap) {
      state.scrap -= BALANCE.relay.costScrap;
      state.supplyCap += BALANCE.relay.supply;
    }
  };

  (document.getElementById('trainWorker') as HTMLButtonElement).onclick = trainWorker;
  (document.getElementById('trainSoldier') as HTMLButtonElement).onclick = trainSoldier;
  (document.getElementById('buildRelay') as HTMLButtonElement).onclick = buildRelay;
  (document.getElementById('attackMove') as HTMLButtonElement).onclick = () => { state.soldiers += 0; };
  (document.getElementById('stop') as HTMLButtonElement).onclick = () => { state.soldiers = state.soldiers; };

  const drawHud = (): void => {
    hud.textContent = `Chatarra: ${state.scrap.toFixed(0)} | Energía: ${state.energy.toFixed(0)} | Población: ${state.supplyUsed}/${state.supplyCap} | Recolectores: ${state.workers} | Centinelas: ${state.soldiers} | IA: ${state.aiSoldiers.toFixed(0)} | Núcleo IA: ${state.aiCoreHp.toFixed(0)}`;
  };

  const tick = (time: number): void => {
    if (!running) return;
    const dt = Math.min(0.05, (time - previous) / 1000 || 0.016);
    previous = time;
    updateAi(state, dt);
    fixedUpdate(state, dt);
    drawHud();
    scene.render();
    requestAnimationFrame(tick);
  };

  return {
    start: () => {
      running = true;
      previous = performance.now();
      drawHud();
      requestAnimationFrame(tick);
    }
  };
}
