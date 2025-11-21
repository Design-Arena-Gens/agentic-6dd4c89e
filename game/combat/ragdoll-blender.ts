export interface RagdollState {
  active: boolean;
  blendAlpha: number;
  damping: number;
}

export class RagdollBlender {
  private state: RagdollState = { active: false, blendAlpha: 0, damping: 0.5 };

  enable(damping = 0.5) {
    this.state = { active: true, blendAlpha: 0, damping };
  }

  disable() {
    this.state = { active: false, blendAlpha: 1, damping: 0.5 };
  }

  update(deltaSeconds: number) {
    if (this.state.active) {
      this.state.blendAlpha = Math.min(1, this.state.blendAlpha + deltaSeconds * 2 * (1 - this.state.damping));
    } else {
      this.state.blendAlpha = Math.max(0, this.state.blendAlpha - deltaSeconds * 3);
    }
  }

  getBlendAlpha() {
    return Number(this.state.blendAlpha.toFixed(3));
  }
}
