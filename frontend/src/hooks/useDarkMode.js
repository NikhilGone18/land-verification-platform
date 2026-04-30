import { useEffect, useState } from "react";

const key = "landguard-theme";

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem(key) === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(key, isDark ? "dark" : "light");
  }, [isDark]);

  return { isDark, toggleDarkMode: () => setIsDark((prev) => !prev) };
};
