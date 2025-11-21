interface TelemetryEvent {
  name: string;
  timestamp: number;
  payload: Record<string, unknown>;
}

export class TelemetryBuffer {
  private buffer: TelemetryEvent[] = [];
  private flushIntervalSeconds = 10;
  private lastFlush = Date.now() / 1000;

  capture(name: string, payload: Record<string, unknown>) {
    this.buffer.push({ name, payload, timestamp: Date.now() });
  }

  update() {
    const now = Date.now() / 1000;
    if (now - this.lastFlush >= this.flushIntervalSeconds && this.buffer.length > 0) {
      this.flush();
      this.lastFlush = now;
    }
  }

  private flush() {
    const payload = [...this.buffer];
    this.buffer = [];
    // Replace with actual HTTP/UDP dispatch as needed.
    console.info("Telemetry flush", payload.length, "events");
  }
}
