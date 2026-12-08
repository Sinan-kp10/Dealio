import { useEffect, useState } from "react";
import { formatCount } from "../../../../utils/numberFormatter";
import type { AdminTopCategory } from "../../types/admin-dashboard.types";

const BAR_COLORS = [
  "bg-[#244673]",
  "bg-emerald-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-indigo-500",
  "bg-teal-500",
];

interface AdminTopCategoriesCardProps {
  topCategories: AdminTopCategory[];
}

export function AdminTopCategoriesCard({
  topCategories,
}: AdminTopCategoriesCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
      <div>
        <h2 className="text-base font-bold text-[#0F1D2F]">
          Top Selling Categories
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Most active categories by deals
        </p>
      </div>

      {topCategories.length === 0 ? (
        <div className="py-12 text-center text-sm text-slate-400">
          No category deals yet
        </div>
      ) : (
        <div className="space-y-4 pt-2">
          {topCategories.map((cat, index) => (
            <div key={cat.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F1D2F]">{cat.name}</span>
                <span className="font-bold text-slate-600">
                  {formatCount(cat.deals)} deals
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${BAR_COLORS[index % BAR_COLORS.length]}`}
                  style={{ width: mounted ? `${cat.percent}%` : "0%" }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
