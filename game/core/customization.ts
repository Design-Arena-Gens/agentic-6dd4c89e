export interface CustomizationSlot {
  id: string;
  label: string;
  options: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  stats?: Record<string, number>;
  unlockCondition?: string;
}

export const defaultCharacterSlots: CustomizationSlot[] = [
  {
    id: "outfit",
    label: "Outfit",
    options: [
      { id: "street", name: "Streetwear", rarity: "common" },
      { id: "stealth", name: "Stealth Suit", rarity: "rare", unlockCondition: "complete_heist_03" },
      { id: "vip", name: "VIP Tailored", rarity: "epic", unlockCondition: "reputation_vip" }
    ]
  },
  {
    id: "vehicle",
    label: "Primary Vehicle",
    options: [
      { id: "coupe", name: "Blade Coupe", rarity: "common", stats: { speed: 7, handling: 6 } },
      { id: "hyper", name: "Nexus Hypercar", rarity: "legendary", stats: { speed: 10, handling: 8 }, unlockCondition: "mission_finale" }
    ]
  }
];
