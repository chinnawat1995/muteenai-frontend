import { cn } from "@/utils/cn";

/**
 * The ดูดวง crystal-ball orb — layered glass fill, glow halo, rotating swirl,
 * highlight and twinkling sparkle. Animations are CSS and auto-disable under
 * `prefers-reduced-motion` (see index.css).
 */
export function CrystalOrb({ className }: { className?: string }) {
  return (
    <div className={cn("animate-orb-float relative h-14 w-14", className)} aria-hidden>
      {/* glow halo */}
      <div
        className="animate-orb-glow absolute -inset-1.75 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(231,194,92,0.6), transparent 70%)",
        }}
      />
      {/* glass orb */}
      <div
        className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-white"
        style={{
          background:
            "radial-gradient(circle at 34% 28%, #fff6df 0%, #e7c25c 20%, #9a6cff 58%, #3a2d6b 100%)",
          boxShadow:
            "0 7px 16px rgba(58,45,107,0.5), inset 0 -6px 12px rgba(26,18,48,0.55), inset 0 6px 10px rgba(255,255,255,0.45)",
        }}
      >
        {/* rotating swirl */}
        <div
          className="animate-orb-swirl absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.4), transparent 38%, rgba(231,194,92,0.5), transparent 70%, rgba(255,255,255,0.3), transparent)",
            mixBlendMode: "screen",
          }}
        />
        {/* highlight */}
        <div className="absolute top-2.25 left-3.25 h-2.75 w-4 rounded-full bg-white/85 blur-[1px]" />
        {/* sparkle */}
        <div className="animate-orb-twinkle absolute right-3 bottom-3.25 text-[10px] leading-none text-white">
          ✦
        </div>
      </div>
    </div>
  );
}
