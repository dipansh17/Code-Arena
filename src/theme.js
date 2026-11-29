import { extendTheme } from "@chakra-ui/react";

export const FONT_STACKS = {
  sans: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
};

export const PALETTE = {
  light: {
    canvas: "#F6F5F0",
    surface: "#FFFFFF",
    subtle: "#ECEAE2",
    hover: "#E4E1D6",
    border: "#DDD9CE",
    borderStrong: "#C5C0B2",
    textPrimary: "#161614",
    textSecondary: "#57564F",
    textMuted: "#716F66",
    accent: "#D9480F",
    accentHover: "#C23D0A",
    accentFg: "#FFFFFF",
    accentTint: "#FFF1EB",
    success: "#15803D",
    successTint: "#ECFDF5",
    error: "#B91C1C",
    errorTint: "#FEF2F2",
    warning: "#B45309",
    warningTint: "#FFFBEB",
    focusRing: "#D9480F",
    monacoBg: "#FFFFFF",
    monacoGutter: "#FAF9F6",
    monacoLineHighlight: "#F6F5F0",
    monacoSelection: "#FDE4D8",
  },
  dark: {
    canvas: "#0F1012",
    surface: "#16181C",
    subtle: "#1E2127",
    hover: "#262A32",
    border: "#2A2D35",
    borderStrong: "#3B3F4A",
    textPrimary: "#F3F2EE",
    textSecondary: "#A4A8B3",
    textMuted: "#848996",
    accent: "#FF6B35",
    accentHover: "#FF7E4D",
    accentFg: "#111214",
    accentTint: "#2C1B14",
    success: "#34D399",
    successTint: "#0F2922",
    error: "#F87171",
    errorTint: "#2D1619",
    warning: "#FBBF24",
    warningTint: "#2B2111",
    focusRing: "#FF6B35",
    monacoBg: "#16181C",
    monacoGutter: "#131519",
    monacoLineHighlight: "#1E2127",
    monacoSelection: "#3A251E",
  },
};

export const getPalette = (isDark) => (isDark ? PALETTE.dark : PALETTE.light);

const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
  fonts: {
    heading: FONT_STACKS.sans,
    body: FONT_STACKS.sans,
    mono: FONT_STACKS.mono,
  },
  styles: {
    global: (props) => {
      const isDark = props.colorMode === "dark";
      const tokens = getPalette(isDark);
      return {
        "html, body, #root": {
          minHeight: "100%",
        },
        html: {
          scrollBehavior: "smooth",
        },
        "@media (prefers-reduced-motion: reduce)": {
          html: {
            scrollBehavior: "auto",
          },
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
          },
        },
        body: {
          margin: 0,
          backgroundColor: tokens.canvas,
          color: tokens.textPrimary,
          fontFamily: FONT_STACKS.sans,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
        "*": {
          boxSizing: "border-box",
        },
        "::selection": {
          backgroundColor: tokens.accentTint,
          color: tokens.textPrimary,
        },
        "a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, [tabindex]:focus-visible": {
          outline: `2px solid ${tokens.focusRing}`,
          outlineOffset: "2px",
        },
      };
    },
  },
});

export default theme;
