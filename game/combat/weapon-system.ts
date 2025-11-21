import { ECSWorld, Entity, System } from "../core/ecs";
import { EventBus } from "../core/event-bus";

interface WeaponComponent {
  type: "weapon";
  fireRate: number;
  recoil: number;
  projectileSpeed: number;
  ammo: number;
  lastFireTimestamp: number;
}

interface FireCommandComponent {
  type: "weapon:command";
  triggerHeld: boolean;
  aimDirection: { x: number; y: number; z: number };
}

interface TransformComponent {
  type: "transform";
  position: { x: number; y: number; z: number };
}

export class WeaponFireSystem implements System {
  constructor(private readonly bus: EventBus) {}

  update(world: ECSWorld, deltaSeconds: number): void {
    const now = Date.now() / 1000;
    for (const [entity, [weapon, command, transform]] of world.view<WeaponComponent | FireCommandComponent | TransformComponent>(
      "weapon",
      "weapon:command",
      "transform"
    )) {
      const weaponComponent = weapon as WeaponComponent;
      const commandComponent = command as FireCommandComponent;
      const transformComponent = transform as TransformComponent;

      if (!commandComponent.triggerHeld) continue;
      if (weaponComponent.ammo <= 0) {
        this.bus.emit("weapon:dryFire", { entity });
        continue;
      }

      const fireCooldown = 1 / weaponComponent.fireRate;
      if (now - weaponComponent.lastFireTimestamp < fireCooldown) continue;

      weaponComponent.lastFireTimestamp = now;
      weaponComponent.ammo -= 1;

      const spread = weaponComponent.recoil * (Math.random() - 0.5);
      const direction = {
        x: commandComponent.aimDirection.x + spread,
        y: commandComponent.aimDirection.y + spread,
        z: commandComponent.aimDirection.z + spread
      };

      this.bus.emit("weapon:fire", {
        entity,
        projectile: {
          origin: transformComponent.position,
          direction,
          speed: weaponComponent.projectileSpeed,
          timestamp: now
        }
      });
    }
  }
}
