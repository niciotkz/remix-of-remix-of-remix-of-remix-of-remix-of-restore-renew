import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

export type Theme = "light" | "dark";

const THEME_COOKIE = "course-theme";

const parseTheme = (value: string | null | undefined): Theme =>
  value === "dark" ? "dark" : "light";

// A cookie, like the language: the server renders the right colours, so there is no flash.
export const getTheme = createIsomorphicFn()
  .server((): Theme => parseTheme(getCookie(THEME_COOKIE)))
  .client((): Theme => parseTheme(document.cookie.match(/(?:^|;\s*)course-theme=([^;]*)/)?.[1]));

export function saveTheme(theme: Theme) {
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax`;
  // Without this every colour transition on the page fires at once and the switch smears.
  const freeze = document.createElement("style");
  freeze.textContent = "*,*::before,*::after{transition:none !important}";
  document.head.append(freeze);
  document.documentElement.classList.toggle("dark", theme === "dark");
  void document.body.offsetHeight;
  requestAnimationFrame(() => requestAnimationFrame(() => freeze.remove()));
}
