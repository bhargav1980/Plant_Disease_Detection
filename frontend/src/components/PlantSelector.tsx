import { PLANTS, type PlantType } from "../lib/plants";
import { cn } from "../lib/utils";

export const PlantSelector = ({
  value,
  onChange,
  label
}: {
  value: PlantType;
  onChange: (p: PlantType) => void;
  label?: string;
}) => {
  return (
    <div className="w-full">
      {label && <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6 px-1">{label}</p>}
      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory px-4 -mx-4 h-64 items-center">
        {PLANTS.map((p) => {
          const active = p.name === value;
          return (
             <button
                key={p.name}
                onClick={() => onChange(p.name)}
                className={cn(
                  "snap-center min-w-[65%] aspect-[4/5] rounded-[32px] border-2 flex flex-col items-center justify-center gap-4 transition-all duration-500 box-border shrink-0",
                  active
                    ? "bg-white dark:bg-gray-900 border-[#22c55e] text-gray-800 shadow-[0_15px_30px_rgba(34,197,94,0.12)] scale-100 ring-4 ring-green-500/5"
                    : "bg-white/40 dark:bg-gray-800/20 border-transparent text-gray-400 dark:text-gray-600 scale-[0.9] opacity-50 grayscale"
                )}
              >
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center text-5xl shadow-inner transition-colors duration-500",
                  active ? "bg-green-50 dark:bg-green-900/30" : "bg-gray-50 dark:bg-gray-800/30"
                )}>
                  {p.emoji}
                </div>
                <span className={cn("text-xl font-black tracking-tight", active ? "text-gray-800 dark:text-gray-100" : "text-gray-400 dark:text-gray-600")}>
                  {p.name}
                </span>
             </button>
          );
        })}
      </div>
    </div>
  );
};