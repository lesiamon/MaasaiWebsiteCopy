import { RouterProvider } from "react-router";
import { router } from "./routes";
import { ThemeProvider } from "./theme";
import InstallPrompt from "./components/InstallPrompt";

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
      <InstallPrompt />
    </ThemeProvider>
  );
}
