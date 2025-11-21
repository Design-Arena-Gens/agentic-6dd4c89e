export type EventPayload = Record<string, unknown>;

export type EventHandler<T extends EventPayload> = (payload: T) => void;

export class EventBus {
  private listeners = new Map<string, Set<EventHandler<any>>>();

  on<T extends EventPayload>(eventName: string, handler: EventHandler<T>) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName)!.add(handler as EventHandler<any>);
  }

  off<T extends EventPayload>(eventName: string, handler: EventHandler<T>) {
    this.listeners.get(eventName)?.delete(handler as EventHandler<any>);
  }

  emit<T extends EventPayload>(eventName: string, payload: T) {
    this.listeners.get(eventName)?.forEach((handler) => handler(payload));
  }

  once<T extends EventPayload>(eventName: string, handler: EventHandler<T>) {
    const wrapper: EventHandler<T> = (payload) => {
      handler(payload);
      this.off(eventName, wrapper);
    };
    this.on(eventName, wrapper);
  }
}
