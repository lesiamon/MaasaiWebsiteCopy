import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { Home } from "./pages/Home";
import { CulturePage } from "./pages/CulturePage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { GalleryPage } from "./pages/GalleryPage";
import { ShopPage } from "./pages/ShopPage";
import { LearnPage } from "./pages/LearnPage";
import { CommunityPage } from "./pages/CommunityPage";
import { VisitPage } from "./pages/VisitPage";
import { AdminPage } from "./pages/AdminPage";
import { NotFound } from "./pages/NotFound";
import { ErrorFallback } from "./components/ErrorFallback";

export const router = createBrowserRouter([
  { path: "/admin", Component: AdminPage, ErrorBoundary: ErrorFallback },
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: ErrorFallback,
    children: [
      { index: true, Component: Home, ErrorBoundary: ErrorFallback },
      { path: "culture",    Component: CulturePage,    ErrorBoundary: ErrorFallback },
      { path: "experience", Component: ExperiencePage, ErrorBoundary: ErrorFallback },
      { path: "gallery",    Component: GalleryPage,    ErrorBoundary: ErrorFallback },
      { path: "shop",       Component: ShopPage,       ErrorBoundary: ErrorFallback },
      { path: "learn",      Component: LearnPage,      ErrorBoundary: ErrorFallback },
      { path: "community",  Component: CommunityPage,  ErrorBoundary: ErrorFallback },
      { path: "visit",      Component: VisitPage,      ErrorBoundary: ErrorFallback },
      { path: "*", Component: NotFound },
    ],
  },
]);
