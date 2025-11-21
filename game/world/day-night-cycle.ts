import { EventBus } from "../core/event-bus";

export interface DayNightConfig {
  secondsPerDay: number;
  sunriseHour: number;
  sunsetHour: number;
}

export class DayNightCycle {
  private timeOfDay = 12; // midday start

  constructor(private readonly bus: EventBus, private readonly config: DayNightConfig) {}

  setTime(hour: number) {
    this.timeOfDay = hour % 24;
    this.emit();
  }

  update(deltaSeconds: number) {
    const hourIncrement = (24 / this.config.secondsPerDay) * deltaSeconds;
    this.timeOfDay = (this.timeOfDay + hourIncrement) % 24;
    this.emit();
  }

  getLightIntensity() {
    const { sunriseHour, sunsetHour } = this.config;
    if (this.timeOfDay < sunriseHour || this.timeOfDay > sunsetHour) {
      return 0.1;
    }
    const dayLength = sunsetHour - sunriseHour;
    const normalized = (this.timeOfDay - sunriseHour) / dayLength;
    return Math.sin(normalized * Math.PI);
  }

  private emit() {
    this.bus.emit("world:time", {
      hour: Number(this.timeOfDay.toFixed(2)),
      light: Number(this.getLightIntensity().toFixed(3))
    });
  }
}
