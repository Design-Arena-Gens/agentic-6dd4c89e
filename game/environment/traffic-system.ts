import { ECSWorld, Entity, System } from "../core/ecs";
import { EventBus } from "../core/event-bus";

interface TrafficVehicleComponent {
  type: "traffic:vehicle";
  laneId: string;
  speed: number;
  desiredSpeed: number;
}

interface TrafficLane {
  id: string;
  nodes: { x: number; y: number; z: number }[];
  speedLimit: number;
}

export class TrafficSystem implements System {
  private lanes = new Map<string, TrafficLane>();

  constructor(private readonly bus: EventBus) {}

  registerLane(lane: TrafficLane) {
    this.lanes.set(lane.id, lane);
  }

  update(world: ECSWorld, deltaSeconds: number): void {
    for (const [entity, [vehicle]] of world.view<TrafficVehicleComponent>("traffic:vehicle")) {
      const component = vehicle as TrafficVehicleComponent;
      const lane = this.lanes.get(component.laneId);
      if (!lane) continue;

      const speedLimit = lane.speedLimit;
      const acceleration = (component.desiredSpeed - component.speed) * 0.5;
      component.speed = Math.min(speedLimit, Math.max(0, component.speed + acceleration * deltaSeconds));

      this.bus.emit("traffic:update", { entity, laneId: lane.id, speed: component.speed });
    }
  }
}
