import { EventBus } from "../core/event-bus";

interface ReplicatedComponent {
  id: string;
  version: number;
  payload: Record<string, unknown>;
}

interface ReplicatedEntity {
  id: string;
  components: Map<string, ReplicatedComponent>;
}

export class ReplicationLayer {
  private entities = new Map<string, ReplicatedEntity>();
  private dirtyEntities = new Set<string>();

  constructor(private readonly bus: EventBus) {}

  registerComponent(entityId: string, componentId: string, payload: Record<string, unknown>) {
    const entity = this.getOrCreateEntity(entityId);
    const component: ReplicatedComponent = {
      id: componentId,
      version: 1,
      payload
    };
    entity.components.set(componentId, component);
    this.markDirty(entityId);
  }

  updateComponent(entityId: string, componentId: string, payload: Record<string, unknown>) {
    const entity = this.getOrCreateEntity(entityId);
    const component = entity.components.get(componentId);
    if (!component) throw new Error(`component ${componentId} missing on ${entityId}`);
    component.version += 1;
    component.payload = payload;
    this.markDirty(entityId);
  }

  removeComponent(entityId: string, componentId: string) {
    const entity = this.getOrCreateEntity(entityId);
    entity.components.delete(componentId);
    this.markDirty(entityId);
  }

  flushReplicas() {
    for (const entityId of this.dirtyEntities) {
      const entity = this.entities.get(entityId);
      if (!entity) continue;
      const payload = Array.from(entity.components.values()).map((component) => ({
        id: component.id,
        version: component.version,
        payload: component.payload
      }));
      this.bus.emit("network:replica:update", { entityId, components: payload });
    }
    this.dirtyEntities.clear();
  }

  private getOrCreateEntity(id: string): ReplicatedEntity {
    if (!this.entities.has(id)) {
      this.entities.set(id, { id, components: new Map() });
    }
    return this.entities.get(id)!;
  }

  private markDirty(entityId: string) {
    this.dirtyEntities.add(entityId);
  }
}
