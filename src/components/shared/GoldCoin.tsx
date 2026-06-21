import { cn } from "@/utils/cn";

/**
 * The wallet's gold credit coin — radial gold gradient, inset highlight/shadow,
 * a ฿ glyph, and a twinkling ✦ sparkle (CSS `coinShine`). Pure CSS, no image.
 */
export function GoldCoin({ size = 50, className }: { size?: number; className?: string }) {
  return (
    <div
      className={cn("relative flex flex-none items-center justify-center rounded-full", className)}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 36% 30%, #fff4d4, #e7c25c 38%, #c9a227 70%, #9a7a18)",
        boxShadow:
          "inset 0 2px 3px rgba(255,255,255,0.6), inset 0 -3px 5px rgba(120,90,14,0.55), 0 4px 10px rgba(154,122,24,0.4)",
      }}
      aria-hidden
    >
      <span className="font-display leading-none text-[#7a5a0e]" style={{ fontSize: size * 0.46 }}>
        ฿
      </span>
      <span
        className="animate-coin-shine absolute text-white"
        style={{ top: size * 0.1, right: size * 0.14, fontSize: size * 0.2 }}
      >
        ✦
      </span>
    </div>
  );
}
