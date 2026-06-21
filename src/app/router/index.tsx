import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
  Outlet,
} from "@tanstack/react-router";
import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { AuthPending, AuthErrorScreen } from "@/components/shared/AuthSplash";
import { MainLayout } from "@/app/layouts/MainLayout";
import { HomePage } from "@/app/pages/home/HomePage";
import { PlacesListPage } from "@/app/pages/places/PlacesListPage";
import { PlaceDetailPage } from "@/app/pages/places/PlaceDetailPage";
import { ReaderPickerPage } from "@/app/pages/horoscope/ReaderPickerPage";
import { LiveCallPage } from "@/app/pages/horoscope/LiveCallPage";
import { CreditPage } from "@/app/pages/credit/CreditPage";
import { ProfilePage } from "@/app/pages/profile/ProfilePage";
import { OnboardingPage } from "@/app/pages/onboarding/OnboardingPage";
import { isOnboarded } from "@/services/onboarding.service";
import { loginWithLine, LIFF_REDIRECTING } from "@/services/auth.service";
import { isAuthenticated } from "@/services/session";

/**
 * The root route gates the entire tree: its `beforeLoad` runs before any child
 * route (including `/`, `/onboarding`, `/home`), so the LINE auto-login always
 * completes — and a session always exists — before any page is reached.
 */
const rootRoute = createRootRoute({
  beforeLoad: async () => {
    if (isAuthenticated()) return;

    try {
      await loginWithLine();
    } catch (err) {
      // Handing off to the LINE login page: keep the pending splash up until the
      // browser navigates away instead of flashing an error.
      if (err instanceof Error && err.message === LIFF_REDIRECTING) {
        await new Promise<never>(() => {});
      }
      throw err;
    }
  },
  component: () => (
    <PhoneFrame>
      <Outlet />
    </PhoneFrame>
  ),
  pendingComponent: AuthPending,
  errorComponent: ({ reset }) => <AuthErrorScreen onRetry={reset} />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: isOnboarded() ? "/home" : "/onboarding" });
  },
});

/** First-run flow (immersive, no bottom nav). */
const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/onboarding",
  component: OnboardingPage,
});

/** Pathless layout route: tabbed screens that share the bottom nav. */
const tabsLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "tabs",
  component: MainLayout,
  beforeLoad: () => {
    if (!isOnboarded()) throw redirect({ to: "/onboarding" });
  },
});

const homeRoute = createRoute({
  getParentRoute: () => tabsLayoutRoute,
  path: "/home",
  component: HomePage,
});

const placesRoute = createRoute({
  getParentRoute: () => tabsLayoutRoute,
  path: "/places",
  component: PlacesListPage,
});

const readersRoute = createRoute({
  getParentRoute: () => tabsLayoutRoute,
  path: "/readers",
  component: ReaderPickerPage,
});

const creditRoute = createRoute({
  getParentRoute: () => tabsLayoutRoute,
  path: "/credit",
  component: CreditPage,
});

const profileRoute = createRoute({
  getParentRoute: () => tabsLayoutRoute,
  path: "/profile",
  component: ProfilePage,
});

/** Immersive routes (no bottom nav). */
const placeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/places/$placeId",
  component: PlaceDetailPage,
});

const callRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/call/$readerId",
  component: LiveCallPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  onboardingRoute,
  tabsLayoutRoute.addChildren([homeRoute, placesRoute, readersRoute, creditRoute, profileRoute]),
  placeDetailRoute,
  callRoute,
]);

export const router = createRouter({
  routeTree,
  // Show the auth splash as soon as the root `beforeLoad` suspends, with no
  // forced minimum so the instant (dev-bypass) path doesn't flash it.
  defaultPendingMs: 0,
  defaultPendingMinMs: 0,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
