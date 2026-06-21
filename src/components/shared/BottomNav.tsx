import { Link, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "@/utils/cn";
import { leftNav, rightNav, orbNav, type NavItem } from "@/app/navigation/nav.config";
import { CrystalOrb } from "./CrystalOrb";

function isActive(currentPath: string, to: string) {
  return currentPath === to || currentPath.startsWith(`${to}/`);
}

function TabButton({ item, active }: { item: NavItem; active: boolean }) {
  const { t } = useTranslation();
  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-1 text-xs",
        active ? "text-gold font-semibold" : "text-muted font-medium",
      )}
    >
      <Icon size={22} strokeWidth={active ? 2.4 : 2} aria-hidden />
      {t(item.labelKey)}
    </Link>
  );
}

export function BottomNav() {
  const { t } = useTranslation();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const orbActive = isActive(pathname, orbNav.to);

  return (
    <nav className="border-hair relative flex h-15 flex-none border-t bg-white">
      <div className="flex flex-1">
        {leftNav.map((item) => (
          <TabButton key={item.to} item={item} active={isActive(pathname, item.to)} />
        ))}
      </div>

      {/* reserved spacer for the center orb */}
      <div className="w-21 flex-none" />

      <div className="flex flex-1">
        {rightNav.map((item) => (
          <TabButton key={item.to} item={item} active={isActive(pathname, item.to)} />
        ))}
      </div>

      {/* raised center crystal-ball tab */}
      <Link
        to={orbNav.to}
        className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1"
      >
        <CrystalOrb />
        <span
          className={cn(
            "text-sm",
            orbActive ? "text-gold font-semibold" : "text-muted font-medium",
          )}
        >
          {t(orbNav.labelKey)}
        </span>
      </Link>
    </nav>
  );
}
