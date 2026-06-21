import { useTranslation } from "react-i18next";
import { Sparkles, Bookmark, Gem, Settings, ChevronRight } from "lucide-react";
import { useUser, useProfileStats } from "@/hooks/useProfile";

const MENU = [
  { key: "history", icon: Sparkles, chip: "bg-saffron/15", color: "text-saffron-deep" },
  { key: "saved", icon: Bookmark, chip: "bg-[#efe9ff]", color: "text-[#6a4fb0]" },
  { key: "lucky", icon: Gem, chip: "bg-mint", color: "text-success" },
  { key: "settings", icon: Settings, chip: "bg-night/8", color: "text-night" },
] as const;

export function ProfilePage() {
  const { t } = useTranslation();
  const { data: user } = useUser();
  const { data: stats } = useProfileStats();

  return (
    <div className="flex flex-col">
      {/* starry header */}
      <div className="bg-hero-night pt-safe flex flex-col items-center rounded-b-[26px] px-4 pb-6 text-center">
        <div className="bg-gold rounded-full p-[3px]">
          <div
            className="h-[72px] w-[72px] rounded-full"
            style={{ background: user?.avatarGradient }}
          />
        </div>
        <div className="font-display text-cream mt-2.5 text-xl">{user?.name}</div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <span className="border-gold/40 bg-gold/15 text-gold-light rounded-full border px-2.5 py-1 text-[11px] font-semibold">
            {user?.zodiacGlyph} {user?.zodiacLabel}
          </span>
          {user?.birthLabel && (
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#b3acc9]">
              {user.birthLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 pt-4 pb-5">
        {/* stat trio */}
        <div className="shadow-card flex items-stretch rounded-2xl bg-white py-3.5">
          {stats?.map((stat, i) => (
            <div
              key={stat.key}
              className={
                i > 0 ? "border-night/8 flex-1 border-l text-center" : "flex-1 text-center"
              }
            >
              <div className="font-display text-night text-lg leading-none">{stat.value}</div>
              <div className="text-muted mt-1 text-[11px] font-medium">
                {t(`profile.stats.${stat.key}`)}
              </div>
            </div>
          ))}
        </div>

        {/* menu list */}
        <div className="shadow-card divide-night/5 flex flex-col divide-y rounded-2xl bg-white px-3.5">
          {MENU.map(({ key, icon: Icon, chip, color }) => (
            <button key={key} type="button" className="flex items-center gap-3 py-3 text-left">
              <div
                className={`flex h-8.5 w-8.5 flex-none items-center justify-center rounded-[10px] ${chip}`}
              >
                <Icon className={`h-[18px] w-[18px] ${color}`} strokeWidth={2.2} />
              </div>
              <span className="text-night flex-1 text-sm font-semibold">
                {t(`profile.menu.${key}`)}
              </span>
              <ChevronRight className="text-muted h-4 w-4" />
            </button>
          ))}
        </div>

        <div className="text-faint pt-1 text-center text-[11px] font-medium">
          {t("profile.version")}
        </div>
      </div>
    </div>
  );
}
