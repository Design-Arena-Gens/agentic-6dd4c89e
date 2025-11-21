export type MissionNodeType =
  | "objective"
  | "sequence"
  | "choice"
  | "wait"
  | "trigger"
  | "dialogue"
  | "reward";

export interface MissionNodeBase {
  id: string;
  type: MissionNodeType;
  label: string;
  children?: MissionNode[];
}

export interface ObjectiveNode extends MissionNodeBase {
  type: "objective";
  description: string;
  completionEvent: string;
}

export interface SequenceNode extends MissionNodeBase {
  type: "sequence";
  children: MissionNode[];
}

export interface ChoiceNode extends MissionNodeBase {
  type: "choice";
  branches: MissionNode[];
}

export interface WaitNode extends MissionNodeBase {
  type: "wait";
  seconds: number;
}

export interface TriggerNode extends MissionNodeBase {
  type: "trigger";
  event: string;
}

export interface DialogueNode extends MissionNodeBase {
  type: "dialogue";
  conversationId: string;
}

export interface RewardNode extends MissionNodeBase {
  type: "reward";
  xp: number;
  cash: number;
  items?: string[];
}

export type MissionNode =
  | ObjectiveNode
  | SequenceNode
  | ChoiceNode
  | WaitNode
  | TriggerNode
  | DialogueNode
  | RewardNode;

export interface MissionDefinition {
  id: string;
  title: string;
  summary: string;
  startingNode: MissionNode;
}
