import { ECSWorld, Entity } from "../core/ecs";
import { EventBus } from "../core/event-bus";
import { BehaviorStatus, Selector, Sequence, ActionNode, Blackboard } from "./behavior-tree";

interface SquadMember {
  entity: Entity;
  role: "leader" | "support" | "breacher";
  blackboard: Blackboard;
}

interface SquadOrder {
  type: "pursue" | "flank" | "fallback" | "search";
  targetPosition?: { x: number; y: number; z: number };
}

export class SquadCoordinator {
  private members: SquadMember[] = [];
  private currentOrder: SquadOrder = { type: "search" };
  private tree: Selector;

  constructor(private readonly world: ECSWorld, private readonly bus: EventBus) {
    this.tree = new Selector([
      new Sequence([
        new ActionNode(() => (this.currentOrder.type === "pursue" ? "running" : "failure")),
        new ActionNode((_, entity) => this.executePursue(entity))
      ]),
      new Sequence([
        new ActionNode(() => (this.currentOrder.type === "flank" ? "running" : "failure")),
        new ActionNode((_, entity) => this.executeFlank(entity))
      ]),
      new Sequence([
        new ActionNode(() => (this.currentOrder.type === "fallback" ? "running" : "failure")),
        new ActionNode((_, entity) => this.executeFallback(entity))
      ])
    ]);
  }

  addMember(entity: Entity, role: SquadMember["role"]) {
    this.members.push({ entity, role, blackboard: new Blackboard() });
  }

  setOrder(order: SquadOrder) {
    this.currentOrder = order;
    this.bus.emit("ai:squad:order", { order });
  }

  update(deltaSeconds: number) {
    for (const member of this.members) {
      const status = this.tree.tick(this.world, member.entity, deltaSeconds);
      if (status === "failure") {
        this.bus.emit("ai:squad:nodeFailure", { entity: member.entity, order: this.currentOrder });
      }
    }
  }

  private executePursue(entity: Entity): BehaviorStatus {
    this.bus.emit("ai:squad:pursue", { entity, order: this.currentOrder });
    return "running";
  }

  private executeFlank(entity: Entity): BehaviorStatus {
    if (!this.currentOrder.targetPosition) return "failure";
    this.bus.emit("ai:squad:flank", { entity, order: this.currentOrder });
    return "running";
  }

  private executeFallback(entity: Entity): BehaviorStatus {
    this.bus.emit("ai:squad:fallback", { entity, order: this.currentOrder });
    return "running";
  }
}
