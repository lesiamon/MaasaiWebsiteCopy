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

export const router = createBrowserRouter([
  { path: "/admin", Component: AdminPage },
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "culture", Component: CulturePage },
      { path: "experience", Component: ExperiencePage },
      { path: "gallery", Component: GalleryPage },
      { path: "shop", Component: ShopPage },
      { path: "learn", Component: LearnPage },
      { path: "community", Component: CommunityPage },
      { path: "visit", Component: VisitPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
