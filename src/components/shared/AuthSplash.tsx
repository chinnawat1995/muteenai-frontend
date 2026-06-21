import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { CrystalOrb } from "@/components/shared/CrystalOrb";
import { Button } from "@/components/ui/button";

/** Shared starry frame used while the LINE auto-login runs or fails. */
function SplashFrame({ children }: { children: ReactNode }) {
  return (
    <PhoneFrame>
      <div className="bg-starfield text-cream flex h-full flex-col items-center justify-center gap-6 px-8 text-center">
        {children}
      </div>
    </PhoneFrame>
  );
}

/** Shown while the root route's `beforeLoad` is authenticating with LINE. */
export function AuthPending() {
  const { t } = useTranslation();
  return (
    <SplashFrame>
      <div className="scale-[1.6]">
        <CrystalOrb />
      </div>
      <p className="text-sm font-medium text-white/70">{t("auth.connecting")}</p>
    </SplashFrame>
  );
}

/** Shown when LINE login fails; `onRetry` re-runs the root `beforeLoad`. */
export function AuthErrorScreen({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <SplashFrame>
      <div className="scale-[1.6]">
        <CrystalOrb />
      </div>
      <div>
        <h1 className="font-display text-cream text-2xl">{t("auth.errorTitle")}</h1>
        <p className="mt-2 text-sm whitespace-pre-line text-white/70">{t("auth.errorSub")}</p>
      </div>
      <Button type="button" className="w-full max-w-60" onClick={onRetry}>
        {t("auth.retry")}
      </Button>
    </SplashFrame>
  );
}
