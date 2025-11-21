import { EventBus } from "../core/event-bus";
import { MissionDefinition, MissionNode } from "./mission-schema";

type MissionState = "idle" | "running" | "paused" | "complete" | "failed";

export class MissionRunner {
  private state: MissionState = "idle";
  private activeNode: MissionNode | null = null;
  private nodeStartTime = 0;

  constructor(private readonly mission: MissionDefinition, private readonly bus: EventBus) {}

  start() {
    if (this.state !== "idle") throw new Error("Mission already started");
    this.state = "running";
    this.activateNode(this.mission.startingNode);
    this.bus.emit("mission:start", { missionId: this.mission.id });
  }

  tick(deltaSeconds: number) {
    if (this.state !== "running" || !this.activeNode) return;

    switch (this.activeNode.type) {
      case "wait": {
        if (Date.now() / 1000 - this.nodeStartTime >= this.activeNode.seconds) {
          this.advance();
        }
        break;
      }
      default:
        break;
    }
  }

  handleEvent(eventName: string, payload: unknown) {
    if (!this.activeNode || this.state !== "running") return;

    if (this.activeNode.type === "objective" && eventName === this.activeNode.completionEvent) {
      this.bus.emit("mission:objective:complete", { missionId: this.mission.id, nodeId: this.activeNode.id, payload });
      this.advance();
    }

    if (this.activeNode.type === "trigger" && eventName === this.activeNode.event) {
      this.advance();
    }
  }

  private activateNode(node: MissionNode) {
    this.activeNode = node;
    this.nodeStartTime = Date.now() / 1000;
    this.bus.emit("mission:node:start", { missionId: this.mission.id, nodeId: node.id, type: node.type });

    if (node.type === "choice") {
      const preferred = node.branches[0];
      this.activateNode(preferred);
    }

    if (node.type === "reward") {
      this.state = "complete";
      this.bus.emit("mission:complete", { missionId: this.mission.id, reward: node });
    }
  }

  private advance() {
    if (!this.activeNode) return;

    const siblings = this.findSiblings(this.mission.startingNode, this.activeNode.id);
    if (!siblings) {
      this.state = "complete";
      this.bus.emit("mission:complete", { missionId: this.mission.id });
      return;
    }

    const currentIndex = siblings.findIndex((node) => node.id === this.activeNode?.id);
    const next = siblings[currentIndex + 1];
    if (!next) {
      this.state = "complete";
      this.bus.emit("mission:complete", { missionId: this.mission.id });
      return;
    }
    this.activateNode(next);
  }

  private findSiblings(root: MissionNode, nodeId: string): MissionNode[] | null {
    if (root.children?.some((child) => child.id === nodeId)) {
      return root.children ?? null;
    }
    if (root.children) {
      for (const child of root.children) {
        const result = this.findSiblings(child, nodeId);
        if (result) return result;
      }
    }
    if (root.type === "choice") {
      for (const branch of root.branches) {
        const result = this.findSiblings(branch, nodeId);
        if (result) return result;
      }
    }
    return null;
  }
}
