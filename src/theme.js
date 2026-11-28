import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
  fonts: {
    heading: "Inter, Sora, ui-sans-serif, system-ui, sans-serif",
    body: "Inter, Sora, ui-sans-serif, system-ui, sans-serif",
  },
  styles: {
    global: {
      "html, body, #root": { minHeight: "100%" },
      body: {
        margin: 0,
        background: "#09090f",
        fontFamily: "Inter, Sora, ui-sans-serif, system-ui, sans-serif",
        WebkitFontSmoothing: "antialiased",
      },
      "*": { boxSizing: "border-box" },
      "::selection": { background: "rgba(139,92,246,.35)", color: "white" },
    },
  },
});

export default theme;
