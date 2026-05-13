export const BALANCE = {
  worker: { costScrap: 40, buildTime: 5, carry: 10 },
  soldier: { costScrap: 70, costEnergy: 20, buildTime: 8, integrity: 100, posture: 100 },
  relay: { costScrap: 80, buildTime: 10, supply: 5, energyPerSec: 1 },
  core: { supply: 8 }
} as const;
