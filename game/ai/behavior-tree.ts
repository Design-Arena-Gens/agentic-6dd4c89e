import { ECSWorld, Entity } from "../core/ecs";

export type BehaviorStatus = "success" | "failure" | "running";

export interface BehaviorNode {
  tick(world: ECSWorld, entity: Entity, deltaSeconds: number): BehaviorStatus;
  reset(): void;
}

export class Sequence implements BehaviorNode {
  private index = 0;

  constructor(private readonly nodes: BehaviorNode[]) {}

  tick(world: ECSWorld, entity: Entity, deltaSeconds: number): BehaviorStatus {
    while (this.index < this.nodes.length) {
      const status = this.nodes[this.index].tick(world, entity, deltaSeconds);
      if (status === "running") {
        return "running";
      }
      if (status === "failure") {
        this.reset();
        return "failure";
      }
      this.index += 1;
    }
    this.reset();
    return "success";
  }

  reset() {
    this.index = 0;
    this.nodes.forEach((node) => node.reset());
  }
}

export class Selector implements BehaviorNode {
  private index = 0;

  constructor(private readonly nodes: BehaviorNode[]) {}

  tick(world: ECSWorld, entity: Entity, deltaSeconds: number): BehaviorStatus {
    while (this.index < this.nodes.length) {
      const status = this.nodes[this.index].tick(world, entity, deltaSeconds);
      if (status === "success") {
        this.reset();
        return "success";
      }
      if (status === "running") {
        return "running";
      }
      this.index += 1;
    }
    this.reset();
    return "failure";
  }

  reset() {
    this.index = 0;
    this.nodes.forEach((node) => node.reset());
  }
}

export class Wait implements BehaviorNode {
  private elapsed = 0;

  constructor(private readonly duration: number) {}

  tick(_: ECSWorld, __: Entity, deltaSeconds: number): BehaviorStatus {
    this.elapsed += deltaSeconds;
    if (this.elapsed >= this.duration) {
      this.reset();
      return "success";
    }
    return "running";
  }

  reset() {
    this.elapsed = 0;
  }
}

export class ActionNode implements BehaviorNode {
  constructor(private readonly action: (world: ECSWorld, entity: Entity, deltaSeconds: number) => BehaviorStatus) {}

  tick(world: ECSWorld, entity: Entity, deltaSeconds: number): BehaviorStatus {
    return this.action(world, entity, deltaSeconds);
  }

  reset() {}
}

export class Blackboard {
  private store = new Map<string, unknown>();

  set<T>(key: string, value: T) {
    this.store.set(key, value);
  }

  get<T>(key: string): T | undefined {
    return this.store.get(key) as T | undefined;
  }
}
