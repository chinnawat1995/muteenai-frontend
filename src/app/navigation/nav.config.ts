import { Home, MapPin, Coins, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  /** i18n key under `nav.*` */
  labelKey: string;
  to: string;
  icon: LucideIcon;
}

/** Two tabs sit left of the center orb, two to the right (2 + orb + 2). */
export const leftNav: NavItem[] = [
  { labelKey: "nav.home", to: "/home", icon: Home },
  { labelKey: "nav.places", to: "/places", icon: MapPin },
];

export const rightNav: NavItem[] = [
  { labelKey: "nav.credit", to: "/credit", icon: Coins },
  { labelKey: "nav.profile", to: "/profile", icon: User },
];

/** The raised center crystal-ball tab routes to the reader picker. */
export const orbNav = { labelKey: "nav.horoscope", to: "/readers" };
