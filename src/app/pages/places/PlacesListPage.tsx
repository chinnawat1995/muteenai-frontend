import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import { usePlaces } from "@/hooks/usePlaces";
import { PlaceCategory, PlaceStatus } from "@/enums";
import type { Place } from "@/@types";
import { cn } from "@/utils/cn";

const FILTERS = [
  { key: PlaceCategory.All, labelKey: "places.filterAll" },
  { key: PlaceCategory.Love, labelKey: "places.filterLove" },
  { key: PlaceCategory.Money, labelKey: "places.filterMoney" },
];

function StatusText({ place }: { place: Place }) {
  if (place.status === PlaceStatus.Open) {
    return <span className="text-success font-semibold">เปิดอยู่</span>;
  }
  if (place.status === PlaceStatus.Closing) {
    return <span className="text-warn font-semibold">● ปิด {place.closesAt}</span>;
  }
  return <span className="text-warn font-semibold">● ปิด {place.closesAt}</span>;
}

export function PlacesListPage() {
  const { t } = useTranslation();
  const [view, setView] = useState<"list" | "map">("list");
  const [category, setCategory] = useState<PlaceCategory>(PlaceCategory.All);
  const { data: places, isLoading } = usePlaces(category);

  return (
    <div className="pt-safe flex flex-col gap-3 px-4 pb-4">
      {/* title + segmented toggle */}
      <div className="flex items-center justify-between">
        <h1 className="font-display text-night text-xl">{t("places.title")}</h1>
        <div className="border-night flex overflow-hidden rounded-full border-[1.5px] text-[11px] font-semibold">
          <button
            onClick={() => setView("list")}
            className={cn(
              "px-2.75 py-1.25",
              view === "list" ? "bg-night text-cream" : "text-night",
            )}
          >
            {t("places.tabList")}
          </button>
          <button
            onClick={() => setView("map")}
            className={cn("px-2.75 py-1.25", view === "map" ? "bg-night text-cream" : "text-night")}
          >
            {t("places.tabMap")}
          </button>
        </div>
      </div>

      {/* search pill */}
      <div
        className="text-muted flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium
          shadow-[0_2px_8px_rgba(42,33,80,0.06)]"
      >
        <Search size={16} className="text-gold" />
        {t("places.searchPlaceholder")}
      </div>

      {/* filter chips */}
      <div className="flex gap-2">
        {FILTERS.map((f) => {
          const active = category === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setCategory(f.key)}
              className={cn(
                "rounded-full px-3.25 py-1.25 text-xs",
                active
                  ? "bg-gold font-semibold text-white"
                  : "border-night/12 text-night border bg-white font-medium",
              )}
            >
              {t(f.labelKey)}
            </button>
          );
        })}
      </div>

      {view === "map" ? (
        <div className="text-muted mt-10 text-center text-sm">แผนที่ · เร็ว ๆ นี้</div>
      ) : isLoading ? (
        <div className="text-muted mt-10 text-center text-sm">กำลังโหลด...</div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* first place as a hero-image card */}
          {places?.[0] && (
            <Link
              to="/places/$placeId"
              params={{ placeId: places[0].id }}
              className="shadow-card overflow-hidden rounded-2xl bg-white transition-transform active:scale-[0.98]"
            >
              <div className="relative h-24" style={{ background: places[0].heroGradient }}>
                <span
                  className="absolute top-2.5 right-2.5 rounded-full bg-black/40 px-2.25 py-0.75 text-[11px] font-semibold
                    text-white"
                >
                  ★ {places[0].rating}
                </span>
              </div>
              <div className="px-3.25 py-2.75">
                <div className="text-night text-[15px] font-bold">{places[0].name}</div>
                <div className="text-muted text-xs font-medium">
                  {places[0].distanceKm} {t("common.km")} · <StatusText place={places[0]} /> ·{" "}
                  {places[0].tags[0]?.label}
                </div>
              </div>
            </Link>
          )}

          {/* remaining places as thumbnail-left cards */}
          {places?.slice(1).map((place) => (
            <Link
              key={place.id}
              to="/places/$placeId"
              params={{ placeId: place.id }}
              className="shadow-card flex overflow-hidden rounded-2xl bg-white transition-transform active:scale-[0.98]"
            >
              <div className="w-22.5 flex-none" style={{ background: place.heroGradient }} />
              <div className="flex-1 px-3.25 py-2.75">
                <div className="text-night text-[15px] font-bold">{place.name}</div>
                <div className="text-muted text-xs font-medium">
                  {place.distanceKm} {t("common.km")} · ★ {place.rating}
                </div>
                <div className="mt-0.75 text-[11px]">
                  <StatusText place={place} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
