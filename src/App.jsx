import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Link,
  Text,
  useColorMode,
} from "@chakra-ui/react";
import { getExecutionUsage, subscribeToPresence } from "./api";
import CodeEditor from "./components/CodeEditor";
import RuntimeIndex from "./components/RuntimeIndex";
import { FONT_STACKS, getPalette } from "./theme";

const LANG_PREF_KEY = "code-arena:language";

function App() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const tokens = getPalette(isDark);

  const [onlineUsers, setOnlineUsers] = useState(0);
  const [usage, setUsage] = useState({ used: 0, limit: 50, remaining: 50 });
  const [language, setLanguage] = useState(() => {
    try {
      return window.localStorage.getItem(LANG_PREF_KEY) || "javascript";
    } catch {
      return "javascript";
    }
  });

  useEffect(() => {
    const unsubscribe = subscribeToPresence(setOnlineUsers);
    getExecutionUsage()
      .then(setUsage)
      .catch(() => {});
    return unsubscribe;
  }, []);

  // Keyboard shortcut: Ctrl/Cmd + \ toggles Light/Dark surface
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "\\") {
        event.preventDefault();
        toggleColorMode();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleColorMode]);

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANG_PREF_KEY, nextLang);
    } catch {
      // Ignore storage error
    }
  };

  const quotaRatio =
    usage.limit > 0 ? Math.min(100, Math.round((usage.remaining / usage.limit) * 100)) : 0;

  return (
    <Box
      minH="100vh"
      display="flex"
      flexDirection="column"
      bg={tokens.canvas}
      color={tokens.textPrimary}
      transition="background-color 160ms ease, color 160ms ease"
    >
      {/* Accessible Skip Link */}
      <Link
        href="#workbench"
        position="absolute"
        left="-9999px"
        top="8px"
        zIndex={100}
        px={3}
        py={2}
        borderRadius="6px"
        bg={tokens.accent}
        color={tokens.accentFg}
        fontSize="13px"
        fontWeight="600"
        _focus={{ left: "16px" }}
      >
        Skip to workbench
      </Link>

      {/* Top Instrument Utility Header */}
      <Box
        as="header"
        borderBottom="1px solid"
        borderColor={tokens.border}
        bg={tokens.surface}
      >
        <Container maxW="1440px" px={{ base: 4, md: 6, lg: 8 }}>
          <Flex h="56px" align="center" justify="space-between" gap={4}>
            <Flex align="center" gap={3}>
              <Flex
                w="30px"
                h="30px"
                align="center"
                justify="center"
                borderRadius="6px"
                bg={tokens.textPrimary}
                color={tokens.surface}
                fontFamily={FONT_STACKS.mono}
                fontSize="12px"
                fontWeight="700"
                letterSpacing="-0.04em"
                aria-hidden="true"
              >
                &gt;_
              </Flex>
              <Flex align="baseline" gap={2.5}>
                <Text
                  fontSize="15px"
                  fontWeight="700"
                  letterSpacing="-0.02em"
                  color={tokens.textPrimary}
                >
                  Code Arena
                </Text>
                <Text
                  display={{ base: "none", md: "inline" }}
                  fontFamily={FONT_STACKS.mono}
                  fontSize="11px"
                  color={tokens.textMuted}
                >
                  / Multi-Runtime Workbench
                </Text>
              </Flex>
            </Flex>

            <Flex align="center" gap={{ base: 2, md: 4 }}>
              {/* Live Presence Counter */}
              <Flex
                display={{ base: "none", sm: "flex" }}
                align="center"
                gap={2}
                fontFamily={FONT_STACKS.mono}
                fontSize="11.5px"
                color={tokens.textSecondary}
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                <Box
                  w="7px"
                  h="7px"
                  borderRadius="full"
                  bg={onlineUsers > 0 ? tokens.success : tokens.textMuted}
                  aria-hidden="true"
                />
                <Text as="span">
                  {onlineUsers} {onlineUsers === 1 ? "active" : "online"}
                </Text>
              </Flex>

              {/* Daily Sandbox Quota Meter */}
              <Flex
                align="center"
                gap={2.5}
                px={2.5}
                py={1}
                borderRadius="6px"
                border="1px solid"
                borderColor={tokens.border}
                bg={tokens.canvas}
              >
                <Text
                  fontFamily={FONT_STACKS.mono}
                  fontSize="11px"
                  color={tokens.textSecondary}
                  sx={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {usage.remaining}/{usage.limit} runs
                </Text>
                <Box
                  display={{ base: "none", md: "block" }}
                  w="44px"
                  h="4px"
                  borderRadius="full"
                  bg={tokens.border}
                  overflow="hidden"
                  aria-hidden="true"
                >
                  <Box
                    h="100%"
                    w={`${quotaRatio}%`}
                    bg={usage.remaining <= 5 ? tokens.error : tokens.accent}
                    transition="width 240ms ease"
                  />
                </Box>
              </Flex>

              {/* Light / Dark Surface Switch */}
              <Button
                type="button"
                size="sm"
                h="34px"
                px={2.5}
                borderRadius="6px"
                border="1px solid"
                borderColor={tokens.borderStrong}
                bg={tokens.surface}
                color={tokens.textPrimary}
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                aria-pressed={isDark}
                onClick={toggleColorMode}
                _hover={{ bg: tokens.subtle }}
                transition="background-color 120ms ease"
              >
                {isDark ? (
                  <Box
                    as="svg"
                    w="15px"
                    h="15px"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M10 2.5V4.2M10 15.8V17.5M17.5 10H15.8M4.2 10H2.5M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3M15.3 15.3L14.1 14.1M5.9 5.9L4.7 4.7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </Box>
                ) : (
                  <Box
                    as="svg"
                    w="15px"
                    h="15px"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M16.2 12.6A6.8 6.8 0 0 1 7.4 3.8a7 7 0 1 0 8.8 8.8Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Box>
                )}
              </Button>
            </Flex>
          </Flex>
        </Container>
      </Box>

      {/* Main Content */}
      <Box as="main" flex="1">
        <Container
          maxW="1440px"
          px={{ base: 4, md: 6, lg: 8 }}
          py={{ base: 6, md: 8 }}
        >
          {/* Concise Workbench Header */}
          <Flex
            mb={{ base: 5, md: 6 }}
            align={{ base: "flex-start", md: "flex-end" }}
            justify="space-between"
            direction={{ base: "column", md: "row" }}
            gap={3}
          >
            <Box maxW="640px">
              <Heading
                as="h1"
                fontSize={{ base: "24px", md: "32px" }}
                fontWeight="600"
                letterSpacing="-0.03em"
                lineHeight="1.15"
                mb={1.5}
              >
                Write, compile, and inspect output.
              </Heading>
              <Text fontSize={{ base: "14px", md: "15px" }} color={tokens.textSecondary}>
                Single-buffer execution studio across 21 language toolchains with
                local draft persistence and compiler diagnostics.
              </Text>
            </Box>

            <Link
              href="#runtime-index-heading"
              fontFamily={FONT_STACKS.mono}
              fontSize="12px"
              fontWeight="500"
              color={tokens.accent}
              whiteSpace="nowrap"
              _hover={{ textDecoration: "underline" }}
            >
              Browse 21 runtimes ↓
            </Link>
          </Flex>

          {/* Split-Pane Execution Workbench */}
          <CodeEditor
            language={language}
            onLanguageChange={handleLanguageChange}
            isDark={isDark}
            onUsageUpdate={setUsage}
          />

          {/* Below-the-fold Technical Reference & Runtime Index */}
          <RuntimeIndex
            activeLanguage={language}
            onSelectLanguage={handleLanguageChange}
            isDark={isDark}
          />
        </Container>
      </Box>

      {/* Minimal Architectural Footer */}
      <Box
        as="footer"
        mt={12}
        borderTop="1px solid"
        borderColor={tokens.border}
        bg={tokens.surface}
      >
        <Container maxW="1440px" px={{ base: 4, md: 6, lg: 8 }}>
          <Flex
            py={5}
            direction={{ base: "column", sm: "row" }}
            align={{ base: "flex-start", sm: "center" }}
            justify="space-between"
            gap={2}
            fontFamily={FONT_STACKS.mono}
            fontSize="11.5px"
            color={tokens.textMuted}
          >
            <Text>Code Arena · Instant multi-runtime execution</Text>
            <Text>Piston &amp; Judge0 CE backend · Local buffer persistence</Text>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
