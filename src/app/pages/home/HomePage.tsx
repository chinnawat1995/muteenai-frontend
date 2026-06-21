import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useUser, useDailyHoroscope } from "@/hooks/useProfile";
import { usePlaces } from "@/hooks/usePlaces";
import { PlaceStatus } from "@/enums";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-gold/40 bg-gold/15 text-gold-light rounded-full border px-2.5 py-1 text-[11px] font-semibold">
      {children}
    </span>
  );
}

export function HomePage() {
  const { t } = useTranslation();
  const { data: user } = useUser();
  const { data: daily } = useDailyHoroscope();
  const { data: places } = usePlaces();
  const nearby = places?.[0];

  return (
    <div className="pt-safe flex flex-col gap-3.5 px-4 pb-4">
      {/* greeting */}
      <div className="flex items-center gap-2.75">
        <div
          className="h-10.5 w-10.5 flex-none rounded-full"
          style={{ background: user?.avatarGradient }}
        />
        <div className="flex-1">
          <div className="text-night text-base font-bold">
            {t("home.greeting", { name: user?.name ?? "" })}
          </div>
          <div className="text-muted text-xs font-medium">
            {user?.zodiacLabel} · {t("home.todayGood")}
          </div>
        </div>
      </div>

      {/* daily horoscope hero */}
      <div className="bg-hero-night relative overflow-hidden rounded-[22px] p-4.5">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-display text-cream text-xl">{t("home.dailyTitle")}</div>
            <div className="text-xs font-medium text-[#b3acc9]">
              {daily?.zodiacLabel} · {daily?.dateLabel}
            </div>
          </div>
          <div
            className="border-gold/70 text-gold-light flex h-11 w-11 items-center justify-center rounded-full
              border-[1.5px] text-[22px]"
          >
            {daily?.zodiacGlyph}
          </div>
        </div>
        <p className="mt-2.5 text-[13px] leading-relaxed text-[#e7e3f0]">{daily?.forecast}</p>
        <div className="mt-3 flex gap-2">
          {daily && (
            <>
              <Pill>{t("home.luckyColor", { color: daily.luckyColor })}</Pill>
              <Pill>{t("home.luckyNumber", { numbers: daily.luckyNumbers })}</Pill>
            </>
          )}
        </div>
      </div>

      {/* two feature shortcuts */}
      <div className="flex gap-3">
        <Link
          to="/places"
          className="shadow-card flex-1 overflow-hidden rounded-2xl bg-white transition-transform active:scale-[0.98]"
        >
          <div className="h-16" style={{ background: "linear-gradient(160deg,#f0a85a,#c9772f)" }} />
          <div className="px-3 py-2.5">
            <div className="text-night text-sm font-bold">{t("home.featurePlaces")}</div>
            <div className="text-muted text-[11px] font-medium">{t("home.featurePlacesSub")}</div>
          </div>
        </Link>
        <Link
          to="/readers"
          className="shadow-card flex-1 overflow-hidden rounded-2xl bg-white transition-transform active:scale-[0.98]"
        >
          <div className="h-16" style={{ background: "linear-gradient(160deg,#7a5cc4,#4a2f8f)" }} />
          <div className="px-3 py-2.5">
            <div className="text-night text-sm font-bold">{t("home.featureHoroscope")}</div>
            <div className="text-muted text-[11px] font-medium">
              {t("home.featureHoroscopeSub")}
            </div>
          </div>
        </Link>
      </div>

      {/* nearby */}
      <div className="text-night mt-0.5 text-sm font-bold">{t("home.nearby")}</div>
      {nearby && (
        <Link
          to="/places/$placeId"
          params={{ placeId: nearby.id }}
          className="shadow-card flex items-center gap-2.75 rounded-2xl bg-white p-2.5 transition-transform
            active:scale-[0.98]"
        >
          <div
            className="h-12 w-12 flex-none rounded-xl"
            style={{ background: nearby.heroGradient }}
          />
          <div className="flex-1">
            <div className="text-night text-sm font-semibold">{nearby.name}</div>
            <div className="text-muted text-[11px] font-medium">
              {nearby.distanceKm} {t("common.km")} · ★ {nearby.rating} ·{" "}
              {nearby.status === PlaceStatus.Closed
                ? `ปิด ${nearby.closesAt}`
                : t("common.openNow")}
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
