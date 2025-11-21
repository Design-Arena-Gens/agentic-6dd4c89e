interface FrameState {
  timestamp: number;
  snapshot: Record<string, unknown>;
}

export class LagCompensationBuffer {
  private history: FrameState[] = [];
  private maxSamples = 120;

  record(snapshot: Record<string, unknown>) {
    this.history.push({ timestamp: Date.now(), snapshot });
    if (this.history.length > this.maxSamples) {
      this.history.shift();
    }
  }

  rewind(latencyMs: number) {
    const targetTime = Date.now() - latencyMs;
    for (let i = this.history.length - 1; i >= 0; i -= 1) {
      if (this.history[i].timestamp <= targetTime) {
        return this.history[i].snapshot;
      }
    }
    return this.history[0]?.snapshot ?? null;
  }
}
