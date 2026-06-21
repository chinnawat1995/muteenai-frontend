import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useReaders } from "@/hooks/useReaders";
import { fetchSpecialties } from "@/services/readers.service";
import { ReaderStatus } from "@/enums";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function ReaderPickerPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: readers, isLoading } = useReaders();
  const specialties = fetchSpecialties();
  const [specialty, setSpecialty] = useState(specialties[0]);

  const onlineCount = readers?.filter((r) => r.status === ReaderStatus.Online).length ?? 0;

  return (
    <div className="pt-safe flex flex-col gap-3 px-4 pb-4">
      <div>
        <h1 className="font-display text-night text-xl">{t("readers.title")}</h1>
        <p className="text-muted text-xs font-medium">
          {t("readers.subtitle", { count: onlineCount })}
        </p>
      </div>

      {/* specialty chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {specialties.map((s) => {
          const active = specialty === s;
          return (
            <button
              key={s}
              onClick={() => setSpecialty(s)}
              className={cn(
                "rounded-full px-3.25 py-1.25 text-xs whitespace-nowrap",
                active
                  ? "bg-gold font-semibold text-white"
                  : "border-night/12 text-night border bg-white font-medium",
              )}
            >
              {s}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="text-muted mt-10 text-center text-sm">กำลังโหลด...</div>
      ) : (
        <div className="flex flex-col gap-3">
          {readers?.map((reader) => {
            const online = reader.status === ReaderStatus.Online;
            return (
              <div
                key={reader.id}
                className="shadow-card flex items-center gap-2.75 rounded-2xl bg-white p-3"
              >
                <div className="relative flex-none">
                  <div
                    className="h-13.5 w-13.5 rounded-full"
                    style={{ background: reader.avatarGradient }}
                  />
                  <span
                    className={cn(
                      "absolute right-px bottom-px h-3.25 w-3.25 rounded-full border-2 border-white",
                      online ? "bg-success" : "bg-[#b8b2c4]",
                    )}
                  />
                </div>
                <div className="flex-1">
                  <div className="text-night text-[15px] font-bold">{reader.name}</div>
                  <div className="text-muted text-[11px] font-medium">
                    {reader.specialty} · ★ {reader.rating} ({reader.reviewCount})
                  </div>
                  <div className="text-saffron-deep mt-0.5 text-[13px] font-bold">
                    {t("readers.priceCredits", { price: reader.priceCredits })}
                  </div>
                </div>
                {online ? (
                  <Button
                    variant="gold"
                    size="pill"
                    onClick={() =>
                      navigate({ to: "/call/$readerId", params: { readerId: reader.id } })
                    }
                  >
                    {t("readers.ctaLive")}
                  </Button>
                ) : (
                  <Button variant="muted" size="pill">
                    {t("readers.ctaBook")}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
