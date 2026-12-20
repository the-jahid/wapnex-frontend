import type { ResolvedTheme } from "./theme-constants";

/**
 * Clerk renders its own surfaces (the UserButton popover, modals) and derives
 * alpha scales from these values at runtime, so they must be concrete colours —
 * `var(--app-*)` would not parse. Keep them in step with globals.css.
 */
const palettes = {
  light: {
    colorPrimary: "#171717",
    colorPrimaryForeground: "#fafafa",
    colorBackground: "#ffffff",
    colorForeground: "#171717",
    colorMutedForeground: "#525252",
    colorInput: "#ffffff",
    colorInputForeground: "#171717",
    colorBorder: "#e5e5e5",
    colorNeutral: "#171717",
    colorShadow: "#171717",
  },
  dark: {
    colorPrimary: "#e5e5e5",
    colorPrimaryForeground: "#000000",
    colorBackground: "#000000",
    colorForeground: "#e5e5e5",
    colorMutedForeground: "#a1a1a1",
    colorInput: "#000000",
    colorInputForeground: "#e5e5e5",
    colorBorder: "#404040",
    colorNeutral: "#ffffff",
    colorShadow: "#000000",
  },
} as const;

export function clerkAppearance(theme: ResolvedTheme, avatarSize = 34) {
  return {
    variables: { ...palettes[theme] },
    elements: {
      avatarBox: { height: avatarSize, width: avatarSize },
      // The account popover shows the person's name and email: not for Google Translate.
      userPreviewTextContainer: "notranslate",
    },
  };
}
