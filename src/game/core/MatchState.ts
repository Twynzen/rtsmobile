export type MatchState = {
  scrap: number;
  energy: number;
  supplyUsed: number;
  supplyCap: number;
  workers: number;
  soldiers: number;
  aiSoldiers: number;
  aiCoreHp: number;
};

export const initialState = (): MatchState => ({
  scrap: 120,
  energy: 0,
  supplyUsed: 4,
  supplyCap: 8,
  workers: 4,
  soldiers: 0,
  aiSoldiers: 2,
  aiCoreHp: 1000
});
