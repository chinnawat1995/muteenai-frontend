import type { ReactNode } from "react";

/**
 * Mobile-only app: on phones it fills the viewport; on wider screens it is
 * centered inside a subtle phone frame (handoff targets 320–430px width).
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center sm:py-6">
      <div
        className="bg-cream relative flex h-dvh w-full max-w-107.5 flex-col overflow-hidden sm:h-220
          sm:max-h-[calc(100dvh-3rem)] sm:rounded-[40px] sm:border-[7px] sm:border-[#0d0a1c]
          sm:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
      >
        {children}
      </div>
    </div>
  );
}
