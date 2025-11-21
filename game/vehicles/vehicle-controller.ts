import { ECSWorld, Entity, System } from "../core/ecs";
import { EventBus } from "../core/event-bus";

export interface VehicleInputComponent {
  type: "vehicle:input";
  throttle: number;
  brake: number;
  steering: number;
  handbrake: boolean;
}

export interface VehicleStateComponent {
  type: "vehicle:state";
  speed: number;
  gear: number;
  engineRpm: number;
  driftAngle: number;
}

export interface VehicleHandlingComponent {
  type: "vehicle:handling";
  mass: number;
  maxSpeed: number;
  acceleration: number;
  braking: number;
  grip: number;
}

export class VehicleControllerSystem implements System {
  constructor(private readonly bus: EventBus) {}

  update(world: ECSWorld, deltaSeconds: number) {
    for (const [entity, [input, state, handling]] of world.view<VehicleInputComponent | VehicleStateComponent | VehicleHandlingComponent>(
      "vehicle:input",
      "vehicle:state",
      "vehicle:handling"
    )) {
      this.integrate(entity, input as VehicleInputComponent, state as VehicleStateComponent, handling as VehicleHandlingComponent, deltaSeconds);
    }
  }

  private integrate(
    entity: Entity,
    input: VehicleInputComponent,
    state: VehicleStateComponent,
    handling: VehicleHandlingComponent,
    deltaSeconds: number
  ) {
    const targetAcceleration = input.throttle * handling.acceleration - input.brake * handling.braking;
    const drag = state.speed * state.speed * 0.001 * handling.mass;
    const netAcceleration = targetAcceleration - drag;

    state.speed = Math.max(0, Math.min(state.speed + netAcceleration * deltaSeconds, handling.maxSpeed));
    state.engineRpm = Math.min(9000, state.speed * 200 + Math.random() * 100);
    state.gear = Math.min(6, Math.max(1, Math.ceil(state.speed / 20)));

    if (input.handbrake) {
      state.driftAngle = Math.min(Math.PI / 2, state.driftAngle + deltaSeconds * 2);
    } else {
      state.driftAngle = Math.max(0, state.driftAngle - deltaSeconds * handling.grip);
    }

    this.bus.emit("vehicle:update", { entity, state: { ...state } });
  }
}
