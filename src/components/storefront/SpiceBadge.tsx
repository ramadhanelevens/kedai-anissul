import { Flame } from "lucide-react";
import { VarianProduk } from "@/types";

interface SpiceBadgeProps {
  level: VarianProduk["level_pedas"];
}

const LEVEL_STYLES: Record<
  VarianProduk["level_pedas"],
  { bg: string; text: string; flames: number }
> = {
  Original: { bg: "bg-stone-100 border-stone-200", text: "text-stone-700", flames: 0 },
  Sedang: { bg: "bg-amber-50 border-amber-200", text: "text-amber-800", flames: 1 },
  Pedas: { bg: "bg-orange-50 border-orange-200", text: "text-orange-800", flames: 2 },
  "Extra Pedas": { bg: "bg-red-50 border-red-200", text: "text-red-800", flames: 3 },
};

export function SpiceBadge({ level }: SpiceBadgeProps) {
  const style = LEVEL_STYLES[level] ?? LEVEL_STYLES.Original;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.bg} ${style.text}`}
    >
      {style.flames > 0 && (
        <span className="inline-flex items-center">
          {Array.from({ length: style.flames }).map((_, idx) => (
            <Flame key={idx} className="h-3 w-3 fill-current" />
          ))}
        </span>
      )}
      {level}
    </span>
  );
}
