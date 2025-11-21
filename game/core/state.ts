export interface SaveSlot {
  id: string;
  createdAt: number;
  updatedAt: number;
  headline: string;
}

export interface SerializedGameState {
  version: number;
  worldSeed: number;
  player: Record<string, unknown>;
  progression: Record<string, unknown>;
  inventory: Record<string, unknown>;
  timestamp: number;
}

export class SaveStateManager {
  private slots = new Map<string, SerializedGameState>();

  upsert(slot: SaveSlot, state: SerializedGameState) {
    this.slots.set(slot.id, state);
  }

  load(slotId: string): SerializedGameState | undefined {
    return this.slots.get(slotId);
  }

  export(slotId: string): string {
    const state = this.slots.get(slotId);
    if (!state) throw new Error(`save slot ${slotId} not found`);
    return JSON.stringify(state);
  }

  import(slotId: string, json: string) {
    const state = JSON.parse(json) as SerializedGameState;
    this.slots.set(slotId, state);
  }
}
