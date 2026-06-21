import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Plus,
  RefreshCw,
  Phone,
  Star,
  QrCode,
  CreditCard,
  Wallet as WalletIcon,
} from "lucide-react";
import type { CreditPackage, CreditTransaction } from "@/@types";
import { PaymentMethod, TransactionType } from "@/enums";
import { useWallet, usePackages, useTopUp } from "@/hooks/useCredit";
import { bonusCredits, totalCredits } from "@/services/credit.service";
import { formatCredits } from "@/utils/thaiDate";
import { GoldCoin } from "@/components/shared/GoldCoin";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const fmt = (n: number) => n.toLocaleString("en-US");

export function CreditPage() {
  const { t } = useTranslation();
  const { data: wallet, isFetching, refetch } = useWallet();
  const packages = usePackages();
  const [selected, setSelected] = useState<CreditPackage | null>(null);
  const popular = packages.find((p) => p.popular) ?? packages[0];
  const balance = wallet?.balance ?? 0;

  return (
    <div className="flex flex-col">
      {/* balance band */}
      <div className="bg-hero-night text-cream pt-safe rounded-b-[26px] px-4 pb-5">
        <div className="font-display text-cream text-xl">{t("credit.balanceTitle")}</div>

        <div className="mt-2.5 flex items-center gap-3">
          <GoldCoin size={50} />
          <div className="leading-none">
            <div className="flex items-end gap-1.5">
              <span className="font-display text-[38px] leading-none">{fmt(balance)}</span>
              <span className="text-gold-light pb-1 text-[13px] font-medium">
                {t("credit.creditsSuffix")}
              </span>
            </div>
            <div className="mt-1.5 text-[11px] text-[#b3acc9]">
              {t("credit.balanceSub", { thb: fmt(balance) })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2.5">
          <Button
            size="sm"
            className="h-11 flex-1 rounded-[13px]"
            onClick={() => setSelected(popular)}
          >
            <Plus className="h-4 w-4" strokeWidth={2.6} />
            {t("credit.topup")}
          </Button>
          <button
            type="button"
            onClick={() => refetch()}
            aria-label={t("credit.refresh")}
            className="text-gold-light border-gold-light/60 flex h-11 w-11 flex-none items-center justify-center
              rounded-[13px] border active:scale-[0.97]"
          >
            <RefreshCw className={cn("h-5 w-5", isFetching && "animate-spin")} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* scrollable content */}
      <div className="flex flex-col gap-5 px-4 pt-4 pb-5">
        {/* packages */}
        <section>
          <div className="mb-2.5 flex items-baseline justify-between">
            <h2 className="text-night text-[15px] font-bold">{t("credit.packagesTitle")}</h2>
            <span className="text-muted text-[11px] font-medium">{t("credit.packagesHint")}</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {packages.map((pkg) => (
              <PackageTile key={pkg.id} pkg={pkg} onSelect={() => setSelected(pkg)} />
            ))}
          </div>
        </section>

        {/* activity */}
        <section>
          <div className="mb-2.5 flex items-baseline justify-between">
            <h2 className="text-night text-[15px] font-bold">{t("credit.activityTitle")}</h2>
            <button type="button" className="text-saffron-deep text-[11px] font-semibold">
              {t("common.seeAll")}
            </button>
          </div>
          <div className="shadow-card divide-night/5 flex flex-col divide-y rounded-2xl bg-white px-3.5">
            {wallet?.transactions.slice(0, 4).map((tx) => (
              <ActivityRow key={tx.id} tx={tx} />
            ))}
          </div>
        </section>
      </div>

      {selected && <TopUpSheet pkg={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

/* ----------------------------------------------------------------- pieces */

function PackageTile({ pkg, onSelect }: { pkg: CreditPackage; onSelect: () => void }) {
  const { t } = useTranslation();
  const pct = Math.round(pkg.bonusPct * 100);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        `relative flex flex-col items-start rounded-2xl px-3 py-3 text-left transition-transform
        active:scale-[0.98]`,
        pkg.popular
          ? "border-gold-light border-[1.5px] shadow-[0_6px_16px_rgba(201,162,39,0.25)]"
          : "shadow-card bg-white",
      )}
      style={pkg.popular ? { background: "linear-gradient(160deg,#fff6df,#fbeede)" } : undefined}
    >
      {pkg.popular ? (
        <span
          className="bg-gold-grad text-night absolute -top-2.25 left-1/2 -translate-x-1/2 rounded-full px-2.5 py-0.5
            text-[9px] font-bold whitespace-nowrap"
        >
          {t("credit.popular")} · {t("credit.bonus", { pct })}
        </span>
      ) : (
        pkg.bonusPct > 0 && (
          <span className="bg-mint text-success absolute top-2 right-2 rounded-full px-1.5 py-0.5 text-[9px] font-bold">
            {t("credit.bonus", { pct })}
          </span>
        )
      )}
      <span className="font-display text-night text-[19px] leading-none">{fmt(pkg.credits)}</span>
      <span className="text-muted mt-0.5 text-[11px]">{t("credit.creditsSuffix")}</span>
      <span className="text-saffron-deep mt-1 text-sm font-bold">฿{fmt(pkg.priceTHB)}</span>
    </button>
  );
}

const ACTIVITY_STYLE: Record<TransactionType, { chip: string; icon: string }> = {
  [TransactionType.Spend]: { chip: "bg-rose-soft", icon: "text-rose" },
  [TransactionType.TopUp]: { chip: "bg-mint", icon: "text-success" },
  [TransactionType.Bonus]: { chip: "bg-sand", icon: "text-saffron-deep" },
};

function ActivityRow({ tx }: { tx: CreditTransaction }) {
  const style = ACTIVITY_STYLE[tx.type];
  const Icon =
    tx.type === TransactionType.Spend ? Phone : tx.type === TransactionType.Bonus ? Star : Plus;

  return (
    <div className="flex items-center gap-3 py-3">
      <div
        className={cn(
          "flex h-9 w-9 flex-none items-center justify-center rounded-[11px]",
          style.chip,
        )}
      >
        <Icon className={cn("h-[18px] w-[18px]", style.icon)} strokeWidth={2.2} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-night truncate text-[13px] font-semibold">{tx.title}</div>
        <div className="text-muted text-[10px] font-medium">{tx.datetime}</div>
      </div>
      <div className={cn("text-sm font-bold", tx.amount < 0 ? "text-rose" : "text-success")}>
        {formatCredits(tx.amount)}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- top-up sheet */

const PAYMENT_METHODS: {
  value: PaymentMethod;
  labelKey: string;
  icon: typeof QrCode;
  chip: string;
  iconColor: string;
}[] = [
  {
    value: PaymentMethod.PromptPay,
    labelKey: "promptpay",
    icon: QrCode,
    chip: "bg-[#f0eaff]",
    iconColor: "text-[#6a4fb0]",
  },
  {
    value: PaymentMethod.Card,
    labelKey: "card",
    icon: CreditCard,
    chip: "bg-[#fbeede]",
    iconColor: "text-saffron-deep",
  },
  {
    value: PaymentMethod.TrueMoney,
    labelKey: "truemoney",
    icon: WalletIcon,
    chip: "bg-mint",
    iconColor: "text-success",
  },
];

function TopUpSheet({ pkg, onClose }: { pkg: CreditPackage; onClose: () => void }) {
  const { t } = useTranslation();
  const topUp = useTopUp();
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.PromptPay);
  const bonus = bonusCredits(pkg);
  const total = totalCredits(pkg);

  function pay() {
    topUp.mutate({ pkg, method }, { onSuccess: onClose });
  }

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      {/* backdrop */}
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-[#0d0a1c]/55"
      />

      {/* sheet */}
      <div
        className="animate-sheet-up bg-cream relative flex flex-col gap-3.5 rounded-t-[26px] px-4 pt-3.5 pb-5
          shadow-[0_-12px_30px_rgba(13,10,28,0.35)]"
      >
        <div className="bg-night/20 mx-auto h-1 w-10 rounded-full" />

        <div className="text-center">
          <div className="font-display text-night text-xl">
            {t("credit.sheet.title", { credits: fmt(pkg.credits) })}
          </div>
          <div className="text-muted mt-0.5 text-xs">
            {bonus > 0
              ? t("credit.sheet.sub", { bonus: fmt(bonus), total: fmt(total) })
              : t("credit.sheet.subNoBonus", { total: fmt(total) })}
          </div>
        </div>

        {/* summary card */}
        <div className="bg-hero-night flex items-center gap-3 rounded-2xl px-3.5 py-3">
          <GoldCoin size={40} />
          <div className="flex-1 leading-tight">
            <div className="text-cream text-base font-bold">
              {t("credit.sheet.summaryTotal", { total: fmt(total) })}
            </div>
            <div className="text-[11px] text-[#b3acc9]">{t("credit.sheet.summaryNote")}</div>
          </div>
          <div className="font-display text-gold-light text-xl">฿{fmt(pkg.priceTHB)}</div>
        </div>

        {/* payment methods */}
        <div>
          <div className="text-night mb-2 text-[13px] font-bold">
            {t("credit.sheet.methodsTitle")}
          </div>
          <div className="flex flex-col gap-2">
            {PAYMENT_METHODS.map((m) => {
              const active = method === m.value;
              const Icon = m.icon;
              return (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMethod(m.value)}
                  className={cn(
                    "flex items-center gap-3 rounded-[14px] border bg-white px-3 py-2.5 text-left transition-colors",
                    active ? "border-gold-light border-[1.5px]" : "border-night/10",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8.5 w-8.5 flex-none items-center justify-center rounded-[10px]",
                      m.chip,
                    )}
                  >
                    <Icon className={cn("h-[18px] w-[18px]", m.iconColor)} strokeWidth={2.2} />
                  </div>
                  <span className="text-night flex-1 text-sm font-semibold">
                    {t(`credit.sheet.${m.labelKey}`)}
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 flex-none items-center justify-center rounded-full border-2",
                      active ? "border-gold" : "border-night/20",
                    )}
                  >
                    {active && <span className="bg-gold h-2.5 w-2.5 rounded-full" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <Button className="h-13 w-full" onClick={pay} disabled={topUp.isPending}>
          {topUp.isPending
            ? t("credit.sheet.paying")
            : t("credit.sheet.pay", { thb: fmt(pkg.priceTHB) })}
        </Button>
      </div>
    </div>
  );
}
