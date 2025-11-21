import { EventBus } from "../core/event-bus";

export interface WorldChunk {
  id: string;
  lod: number;
  bounds: { x: number; y: number; width: number; height: number };
  priority: number;
  isLoaded: boolean;
}

export interface StreamingSettings {
  maxActiveChunks: number;
  hysteresis: number;
  preloadRadius: number;
}

export class WorldStreamingGrid {
  private chunks = new Map<string, WorldChunk>();
  private active = new Set<string>();
  private playerPosition = { x: 0, y: 0 };

  constructor(private bus: EventBus, private settings: StreamingSettings) {}

  registerChunk(chunk: Omit<WorldChunk, "isLoaded">) {
    this.chunks.set(chunk.id, { ...chunk, isLoaded: false });
  }

  setPlayerPosition(x: number, y: number) {
    this.playerPosition = { x, y };
  }

  update() {
    const sorted = Array.from(this.chunks.values()).sort((a, b) => {
      const distA = this.distanceToChunk(a);
      const distB = this.distanceToChunk(b);
      return distA - distB || a.priority - b.priority;
    });

    const newActive = new Set<string>();

    for (const chunk of sorted.slice(0, this.settings.maxActiveChunks)) {
      newActive.add(chunk.id);
      if (!chunk.isLoaded) {
        chunk.isLoaded = true;
        this.bus.emit("world:chunk:load", { id: chunk.id, lod: chunk.lod, bounds: chunk.bounds });
      }
    }

    for (const chunk of this.chunks.values()) {
      if (!newActive.has(chunk.id) && chunk.isLoaded) {
        const distance = this.distanceToChunk(chunk);
        if (distance > this.settings.preloadRadius + this.settings.hysteresis) {
          chunk.isLoaded = false;
          this.bus.emit("world:chunk:unload", { id: chunk.id });
        }
      }
    }

    this.active = newActive;
  }

  private distanceToChunk(chunk: WorldChunk) {
    const dx = Math.max(0, Math.abs(this.playerPosition.x - (chunk.bounds.x + chunk.bounds.width / 2)) - chunk.bounds.width / 2);
    const dy = Math.max(0, Math.abs(this.playerPosition.y - (chunk.bounds.y + chunk.bounds.height / 2)) - chunk.bounds.height / 2);
    return Math.hypot(dx, dy);
  }
}
