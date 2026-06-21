import { Outlet } from "@tanstack/react-router";
import { BottomNav } from "@/components/shared/BottomNav";

/**
 * Layout for the primary tabbed screens (home, places, readers, credit,
 * profile): scrollable content + persistent bottom nav. Each page owns its top
 * inset via the `pt-safe` utility (cream pages) or a full-bleed header (credit,
 * profile), so there's no shared mock status bar. Immersive screens (place
 * detail, live call) sit outside this layout.
 */
export function MainLayout() {
  return (
    <>
      <main className="flex-1 overflow-y-auto overscroll-contain">
        <Outlet />
      </main>
      <BottomNav />
    </>
  );
}
