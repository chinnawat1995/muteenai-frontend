import { cn } from "@/utils/cn";

interface SafeAreaTopProps {
  className?: string;
}

/**
 * A transparent spacer that reserves the device status-bar / notch height
 * (`env(safe-area-inset-top)`). Real devices draw their own clock + signal, so
 * we no longer render a mock status bar — this just keeps content off the edge.
 * Used by the immersive screens (place detail, live call) whose own content is
 * full-bleed to the top; tabbed screens use the `pt-safe` utility instead.
 */
export function StatusBar({ className }: SafeAreaTopProps) {
  return (
    <div className={cn("flex-none", className)} style={{ height: "env(safe-area-inset-top)" }} />
  );
}
