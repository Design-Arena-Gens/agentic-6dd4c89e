import { MissionDefinition } from "./mission-schema";

export const HeistIntroMission: MissionDefinition = {
  id: "heist_intro",
  title: "Boosted Beginnings",
  summary: "Steal a prototype hypercar and escape the city pursuit while introducing core mechanics.",
  startingNode: {
    id: "seq_root",
    type: "sequence",
    label: "Root",
    children: [
      {
        id: "obj_infiltrate",
        type: "objective",
        label: "Infiltrate",
        description: "Infiltrate the megacorp garage without triggering alarms.",
        completionEvent: "garage:breach:success"
      },
      {
        id: "dialogue_pre_drive",
        type: "dialogue",
        label: "Briefing",
        conversationId: "heist_intro_brief"
      },
      {
        id: "obj_escape",
        type: "objective",
        label: "Escape",
        description: "Evade the high-speed pursuit and reach the safehouse.",
        completionEvent: "pursuit:ended"
      },
      {
        id: "reward_payout",
        type: "reward",
        label: "Payout",
        xp: 1200,
        cash: 50000,
        items: ["vehicle_mod_stage1", "weapon_skin_nova"]
      }
    ]
  }
};
