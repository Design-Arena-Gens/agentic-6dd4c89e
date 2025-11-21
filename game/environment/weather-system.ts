import { EventBus } from "../core/event-bus";

export type WeatherType = "clear" | "rain" | "storm" | "fog" | "heatwave";

interface WeatherState {
  type: WeatherType;
  intensity: number;
  duration: number;
}

interface WeatherRule {
  probability: number;
  next: WeatherType;
}

const WEATHER_TRANSITIONS: Record<WeatherType, WeatherRule[]> = {
  clear: [
    { probability: 0.6, next: "clear" },
    { probability: 0.3, next: "rain" },
    { probability: 0.1, next: "fog" }
  ],
  rain: [
    { probability: 0.2, next: "storm" },
    { probability: 0.6, next: "rain" },
    { probability: 0.2, next: "clear" }
  ],
  storm: [
    { probability: 0.5, next: "rain" },
    { probability: 0.3, next: "storm" },
    { probability: 0.2, next: "clear" }
  ],
  fog: [
    { probability: 0.6, next: "fog" },
    { probability: 0.3, next: "clear" },
    { probability: 0.1, next: "rain" }
  ],
  heatwave: [
    { probability: 0.7, next: "heatwave" },
    { probability: 0.3, next: "clear" }
  ]
};

export class WeatherSystem {
  private current: WeatherState = { type: "clear", intensity: 0, duration: 60 };
  private elapsed = 0;

  constructor(private readonly bus: EventBus) {}

  update(deltaSeconds: number) {
    this.elapsed += deltaSeconds;

    if (this.elapsed >= this.current.duration) {
      this.transition();
    } else {
      const normalized = this.elapsed / this.current.duration;
      const easing = normalized < 0.5 ? normalized * 2 : (1 - normalized) * 2;
      const intensity = Number((this.current.intensity * easing).toFixed(3));
      this.bus.emit("weather:update", { ...this.current, intensity });
    }
  }

  private transition() {
    const rules = WEATHER_TRANSITIONS[this.current.type];
    const roll = Math.random();
    let accumulator = 0;
    let chosen = rules[0].next;
    for (const rule of rules) {
      accumulator += rule.probability;
      if (roll <= accumulator) {
        chosen = rule.next;
        break;
      }
    }

    this.current = {
      type: chosen,
      intensity: chosen === "clear" ? 0 : Number((Math.random() * 0.75 + 0.25).toFixed(2)),
      duration: Number((Math.random() * 120 + 60).toFixed(0))
    };

    this.elapsed = 0;
    this.bus.emit("weather:transition", { ...this.current });
  }
}
