export interface ProgressionNode {
  id: string;
  label: string;
  description: string;
  requirements: string[];
  rewards: string[];
  children?: ProgressionNode[];
}

export const progressionTree: ProgressionNode = {
  id: "root",
  label: "Street Cred",
  description: "Earn reputation to unlock higher tier missions, contacts, and perks.",
  requirements: [],
  rewards: ["unlock_tier1_contracts"],
  children: [
    {
      id: "tier2",
      label: "Underground Icon",
      description: "Complete high-profile gigs to gain underground notoriety.",
      requirements: ["complete_heist_intro", "own_safehouse"],
      rewards: ["unlock_blackmarket", "unlock_drift_series"],
      children: [
        {
          id: "tier3",
          label: "City Legend",
          description: "Dominate every district to become a household name.",
          requirements: ["finish_campaign", "reputation_max"],
          rewards: ["unlock_vip_missions", "unlock_legendary_cosmetics"]
        }
      ]
    }
  ]
};
