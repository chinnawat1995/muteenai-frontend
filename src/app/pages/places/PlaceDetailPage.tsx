import { useParams, useRouter } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ChevronLeft, Share2, Heart, ImageIcon, Star, Phone, Navigation } from "lucide-react";
import { usePlace } from "@/hooks/usePlaces";
import { Button } from "@/components/ui/button";
import type { Place } from "@/@types";

const TAG_TONE: Record<Place["tags"][number]["tone"], string> = {
  saffron: "bg-[#fbeede] text-saffron-deep border-[#f0cfa6]",
  violet: "bg-[#f0eaff] text-[#6a4fb0] border-[#d8ccf5]",
  green: "bg-[#eef4ee] text-success border-[#c9e2cd]",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-night text-lg">{children}</h2>;
}

function CircleAction({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm">
      {children}
    </span>
  );
}

export function PlaceDetailPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { placeId } = useParams({ from: "/places/$placeId" });
  const { data: place, isLoading } = usePlace(placeId);

  if (isLoading || !place) {
    return (
      <div className="text-muted flex h-full items-center justify-center text-sm">กำลังโหลด...</div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        {/* hero */}
        <div className="relative h-95" style={{ background: place.heroGradient }}>
          <button
            onClick={() => router.history.back()}
            className="absolute top-[calc(env(safe-area-inset-top)+1rem)] left-4.5"
            aria-label="ย้อนกลับ"
          >
            <CircleAction>
              <ChevronLeft size={22} />
            </CircleAction>
          </button>
          <div className="absolute top-[calc(env(safe-area-inset-top)+1rem)] right-4.5 flex gap-2.5">
            <CircleAction>
              <Share2 size={18} />
            </CircleAction>
            <CircleAction>
              <Heart size={19} />
            </CircleAction>
          </div>
          <div
            className="absolute right-4.5 bottom-12 flex items-center gap-1.5 rounded-full bg-black/40 px-3.25 py-1.25
              text-xs font-semibold text-white"
          >
            <ImageIcon size={14} />1 / {place.photoCount}
          </div>
        </div>

        {/* sheet */}
        <div className="bg-cream relative -mt-7.5 flex flex-col gap-5.5 rounded-t-[28px] px-5 pt-5.5 pb-6">
          <div className="-mt-1.5 h-1.25 w-11 self-center rounded-[3px] bg-[#ddd5c5]" />

          {/* title block */}
          <div className="flex flex-col gap-2.5">
            <h1 className="font-display text-night text-[27px] leading-tight">{place.fullName}</h1>
            <div className="text-muted flex flex-wrap items-center gap-2.5 text-[13px] font-medium">
              <span className="text-saffron-deep flex items-center gap-1.5 font-bold">
                <Star size={15} className="fill-gold-light text-saffron-deep" />
                {place.rating}
              </span>
              <span>· {t("detail.reviewsCount", { count: place.reviewCount })}</span>
              <span>
                · {place.distanceKm} {t("common.km")}
              </span>
              <span className="text-success font-semibold">
                · {t("detail.closesAt", { time: place.closesAt })}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap gap-2">
              {place.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`rounded-full border px-3.25 py-1.5 text-xs font-semibold ${TAG_TONE[tag.tone]}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* quick info trio */}
          <div className="flex gap-2.5">
            {[
              { value: place.openAt, label: t("detail.openTime") },
              { value: `฿${place.entryFeeBaht}`, label: t("detail.entryFee") },
              { value: String(place.shrineCount), label: t("detail.shrines") },
            ].map((item) => (
              <div
                key={item.label}
                className="shadow-card flex-1 rounded-2xl bg-white px-2 py-3.25 text-center"
              >
                <div className="text-night text-[17px] font-bold">{item.value}</div>
                <div className="text-muted text-[11px] font-medium">{item.label}</div>
              </div>
            ))}
          </div>

          {/* about */}
          <div className="flex flex-col gap-2.5">
            <SectionTitle>{t("detail.about")}</SectionTitle>
            <p className="text-sm leading-[1.8] text-[#56516b]">
              {place.about}{" "}
              <span className="text-saffron-deep font-semibold">{t("common.readMore")}</span>
            </p>
          </div>

          {/* how to pray */}
          <div className="flex flex-col gap-3">
            <SectionTitle>{t("detail.howToPray")}</SectionTitle>
            {place.howToPray.map((step, i) => (
              <div key={i} className="flex items-start gap-3.25">
                <div
                  className="bg-gold-grad text-night flex h-7.5 w-7.5 flex-none items-center justify-center rounded-full text-sm
                    font-bold"
                >
                  {i + 1}
                </div>
                <p className="pt-0.75 text-sm leading-relaxed text-[#56516b]">{step}</p>
              </div>
            ))}
          </div>

          {/* gallery */}
          <div className="flex flex-col gap-2.75">
            <SectionTitle>{t("detail.photos")}</SectionTitle>
            <div className="no-scrollbar -mx-5 flex gap-2.75 overflow-x-auto px-5">
              {place.photoGradients.map((g, i) => (
                <div
                  key={i}
                  className="shadow-card h-40 w-32.5 flex-none rounded-2xl"
                  style={{ background: g }}
                />
              ))}
            </div>
          </div>

          {/* offerings */}
          <div className="flex flex-col gap-2.75">
            <SectionTitle>{t("detail.offerings")}</SectionTitle>
            <div className="flex gap-2.5">
              {place.offerings.map((o) => (
                <div
                  key={o.name}
                  className="shadow-card flex-1 overflow-hidden rounded-2xl bg-white"
                >
                  <div className="h-18.5" style={{ background: o.gradient }} />
                  <div className="px-2.75 py-2.5">
                    <div className="text-night text-[13px] font-semibold">{o.name}</div>
                    <div className="text-muted text-[11px] font-medium">{o.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* location */}
          <div className="flex flex-col gap-2.75">
            <SectionTitle>{t("detail.location")}</SectionTitle>
            <div className="shadow-card overflow-hidden rounded-2xl bg-white">
              <div
                className="relative h-35"
                style={{
                  background:
                    "repeating-linear-gradient(45deg,#e8e2d4,#e8e2d4 10px,#f1ece0 10px,#f1ece0 20px)",
                }}
              >
                <div
                  className="bg-gold absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-full border-[2.5px]
                    border-white shadow-[0_3px_8px_rgba(0,0,0,0.25)]"
                  style={{ borderRadius: "50% 50% 50% 0", rotate: "-45deg" }}
                />
              </div>
              <div className="flex items-center gap-2.75 px-3.5 py-3.25">
                <p className="flex-1 text-[13px] leading-snug text-[#56516b]">{place.address}</p>
                <button className="text-saffron-deep text-xs font-semibold whitespace-nowrap">
                  {t("common.copy")}
                </button>
              </div>
            </div>
          </div>

          {/* reviews */}
          {place.reviews.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <SectionTitle>{t("detail.reviews")}</SectionTitle>
                <span className="text-saffron-deep text-xs font-semibold">
                  {t("common.seeAll")} ›
                </span>
              </div>
              {place.reviews.map((review) => (
                <div
                  key={review.id}
                  className="shadow-card flex flex-col gap-2 rounded-2xl bg-white p-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="h-9.5 w-9.5 flex-none rounded-full"
                      style={{ background: review.avatarGradient }}
                    />
                    <div className="flex-1">
                      <div className="text-night text-sm font-semibold">{review.author}</div>
                      <div className="text-star text-[11px] font-medium">
                        {"★".repeat(review.rating)} · {review.timeAgo}
                      </div>
                    </div>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#56516b]">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* sticky bottom CTA */}
      <div className="border-hair bg-cream/95 flex flex-none items-center gap-3 border-t px-5 pt-3 pb-5.5 backdrop-blur-md">
        <Button variant="goldOutline" size="icon" aria-label="โทร">
          <Phone size={22} />
        </Button>
        <Button variant="gold" className="flex-1">
          <Navigation size={20} className="fill-night" />
          {t("detail.navigate")}
        </Button>
      </div>
    </div>
  );
}
