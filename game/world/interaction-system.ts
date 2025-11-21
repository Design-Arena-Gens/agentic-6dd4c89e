import { ECSWorld, Entity, System } from "../core/ecs";
import { EventBus } from "../core/event-bus";

interface InteractionComponent {
  type: "interaction";
  id: string;
  cooldown: number;
  lastUsed: number;
}

interface PlayerInputComponent {
  type: "player:input";
  interactPressed: boolean;
}

export class InteractionSystem implements System {
  constructor(private readonly bus: EventBus) {}

  update(world: ECSWorld, deltaSeconds: number): void {
    const now = Date.now() / 1000;
    for (const [entity, [interaction, input]] of world.view<InteractionComponent | PlayerInputComponent>(
      "interaction",
      "player:input"
    )) {
      const interactionComponent = interaction as InteractionComponent;
      const inputComponent = input as PlayerInputComponent;

      if (!inputComponent.interactPressed) continue;
      if (now - interactionComponent.lastUsed < interactionComponent.cooldown) continue;

      interactionComponent.lastUsed = now;
      this.bus.emit("interaction:triggered", { entity, interactionId: interactionComponent.id });
    }
  }
}
