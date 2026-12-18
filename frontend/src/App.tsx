import { RouterProvider } from "react-router-dom";
import { useEffect } from "react";
import { router } from "./app/routing/AppRouter";
import { useThemeStore } from "./stores/themeStore";

export default function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <RouterProvider router={router} />;
}