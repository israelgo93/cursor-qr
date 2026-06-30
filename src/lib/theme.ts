export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "codexqr-theme";

export const CURSOR_CUBE_LOGO_SRC = "/Logos Cursor/CUBE_2D_LIGHT.png";
export const LIGHT_LOGO_SRC = CURSOR_CUBE_LOGO_SRC;
export const DARK_LOGO_SRC = "/Logos Cursor/CUBE_2D_DARK.png";

export function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

export function getNextTheme(theme: ThemeMode): ThemeMode {
  if (theme === "light") return "dark";
  if (theme === "dark") return "system";
  return "light";
}

export function logoForResolvedTheme(theme: ResolvedTheme): string {
  return theme === "light" ? LIGHT_LOGO_SRC : DARK_LOGO_SRC;
}

export function logoNeedsDarkBadge(src: string): boolean {
  const normalizedSrc = decodeURI(src.split("?")[0] ?? src);
  return normalizedSrc === DARK_LOGO_SRC || normalizedSrc.endsWith(DARK_LOGO_SRC);
}
