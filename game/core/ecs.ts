export type Entity = number;

export interface Component {
  readonly type: string;
}

export type ComponentClass<T extends Component> = new (...args: any[]) => T;

interface ComponentStore<T extends Component> {
  [entity: Entity]: T;
}

export class ECSWorld {
  private nextEntity = 1;
  private components = new Map<string, ComponentStore<Component>>();
  private systems: System[] = [];

  spawn(): Entity {
    return this.nextEntity++;
  }

  destroy(entity: Entity) {
    for (const store of this.components.values()) {
      delete store[entity];
    }
  }

  addComponent<T extends Component>(entity: Entity, component: T) {
    const store = this.getStore(component.type);
    store[entity] = component;
  }

  removeComponent(entity: Entity, type: string) {
    const store = this.components.get(type);
    if (store) {
      delete store[entity];
    }
  }

  getComponent<T extends Component>(entity: Entity, type: string): T | undefined {
    const store = this.components.get(type);
    return (store?.[entity] as T | undefined) ?? undefined;
  }

  view<T extends Component>(...types: string[]): Iterable<[Entity, T[]]> {
    const stores = types.map((type) => this.components.get(type));
    if (stores.some((store) => !store)) {
      return [] as Iterable<[Entity, T[]]>;
    }
    const entities = new Set<Entity>();
    stores.forEach((store) => {
      if (!store) return;
      Object.keys(store).forEach((key) => entities.add(Number(key)));
    });

    function* iterator(): Generator<[Entity, T[]]> {
      for (const entity of entities) {
        const componentsForEntity: T[] = [];
        let valid = true;
        for (let i = 0; i < types.length; i += 1) {
          const store = stores[i];
          const component = store?.[entity] as T | undefined;
          if (!component) {
            valid = false;
            break;
          }
          componentsForEntity.push(component);
        }
        if (valid) {
          yield [entity, componentsForEntity];
        }
      }
    }

    const iterable: Iterable<[Entity, T[]]> = {
      [Symbol.iterator]: iterator
    };
    return iterable;
  }

  registerSystem(system: System) {
    this.systems.push(system);
  }

  tick(deltaSeconds: number) {
    for (const system of this.systems) {
      system.update(this, deltaSeconds);
    }
  }

  private getStore(type: string): ComponentStore<Component> {
    if (!this.components.has(type)) {
      this.components.set(type, {});
    }
    return this.components.get(type)!;
  }
}

export interface System {
  update(world: ECSWorld, deltaSeconds: number): void;
}
