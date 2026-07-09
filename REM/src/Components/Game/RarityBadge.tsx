import type { Rarity } from "@/lib/game/types";

const STYLES: Record<Rarity, string> = {
  common: "bg-secondary text-secondary-foreground",
  rare: "bg-primary/25 text-primary",
  surreal: "bg-accent/20 text-blush",
  mythic: "bg-gold/20 text-gold",
};

export function RarityBadge({ rarity }: { rarity: Rarity }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[0.6rem] uppercase tracking-widest ${STYLES[rarity]}`}>
      {rarity}
    </span>
  );
}
