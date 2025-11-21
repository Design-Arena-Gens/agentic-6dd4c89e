export interface GoalState {
  [key: string]: boolean | number;
}

export interface PlannerAction {
  id: string;
  cost: number;
  preconditions: GoalState;
  effects: GoalState;
}

export class GoalPlanner {
  constructor(private readonly actions: PlannerAction[]) {}

  plan(initial: GoalState, goal: GoalState): PlannerAction[] | null {
    const frontier: { state: GoalState; plan: PlannerAction[]; cost: number }[] = [
      { state: initial, plan: [], cost: 0 }
    ];

    while (frontier.length > 0) {
      frontier.sort((a, b) => a.cost - b.cost);
      const current = frontier.shift();
      if (!current) break;

      if (this.matches(current.state, goal)) {
        return current.plan;
      }

      for (const action of this.actions) {
        if (!this.matches(current.state, action.preconditions)) continue;
        const newState = this.applyEffects(current.state, action.effects);
        frontier.push({
          state: newState,
          cost: current.cost + action.cost,
          plan: [...current.plan, action]
        });
      }
    }

    return null;
  }

  private matches(state: GoalState, target: GoalState) {
    return Object.entries(target).every(([key, value]) => state[key] === value);
  }

  private applyEffects(state: GoalState, effects: GoalState): GoalState {
    return { ...state, ...effects };
  }
}
