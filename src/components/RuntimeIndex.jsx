import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import {
  LANGUAGE_CATALOG,
  LANGUAGE_CATEGORIES,
  LANGUAGE_VERSIONS,
} from "../constants";
import { FONT_STACKS, getPalette } from "../theme";

const RUNTIMES = Object.keys(LANGUAGE_VERSIONS).map((id) => ({
  id,
  ...LANGUAGE_CATALOG[id],
}));

const SHORTCUTS = [
  { keys: "Ctrl / ⌘ + Enter", action: "Execute current buffer" },
  { keys: "Ctrl / ⌘ + K", action: "Open language switcher" },
  { keys: "Alt + Shift + R", action: "Reset buffer to starter" },
  { keys: "Ctrl / ⌘ + \\", action: "Toggle Light / Dark surface" },
];

const SANDBOX_SPECS = [
  { label: "Execution Engine", value: "Piston / Judge0 CE" },
  { label: "Timeout / Payload", value: "30s wall · 1 MB source" },
  { label: "Draft Persistence", value: "Per-language local storage" },
  { label: "Quota Window", value: "Shared daily pool (UTC)" },
];

const RuntimeIndex = ({ activeLanguage, onSelectLanguage, isDark }) => {
  const tokens = getPalette(isDark);
  const [category, setCategory] = useState("All");
  const [filterText, setFilterText] = useState("");

  const filteredRuntimes = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return RUNTIMES.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.runtime.toLowerCase().includes(q) ||
        item.file.toLowerCase().includes(q) ||
        item.version.toLowerCase().includes(q)
      );
    });
  }, [category, filterText]);

  const handleLoadRuntime = (langId) => {
    onSelectLanguage(langId);
    const target = document.getElementById("workbench");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box
      as="section"
      aria-labelledby="runtime-index-heading"
      mt={{ base: 10, md: 14 }}
      pt={{ base: 8, md: 12 }}
      borderTop="1px solid"
      borderColor={tokens.borderStrong}
    >
      <Grid
        templateColumns={{ base: "1fr", lg: "minmax(280px, 0.9fr) minmax(0, 1.6fr)" }}
        gap={{ base: 10, lg: 12 }}
        alignItems="start"
      >
        {/* Left Editorial Column: Sandbox Specs & Shortcuts */}
        <Box>
          <Text
            fontFamily={FONT_STACKS.mono}
            fontSize="11px"
            fontWeight="600"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={tokens.accent}
            mb={2}
          >
            Environment
          </Text>
          <Heading
            as="h2"
            id="runtime-index-heading"
            fontSize={{ base: "20px", md: "22px" }}
            fontWeight="600"
            letterSpacing="-0.02em"
            mb={3}
          >
            Deterministic sandboxes without setup overhead.
          </Heading>
          <Text
            fontSize="14px"
            lineHeight="1.6"
            color={tokens.textSecondary}
            mb={6}
          >
            Write and verify standalone algorithms, inspect compiler diagnostics,
            and compare behavior across 21 language toolchains in one persistent
            buffer.
          </Text>

          {/* Sandbox Specifications Table */}
          <Box
            borderTop="1px solid"
            borderColor={tokens.border}
            mb={8}
          >
            {SANDBOX_SPECS.map((spec) => (
              <Flex
                key={spec.label}
                py={2.5}
                justify="space-between"
                align="baseline"
                gap={4}
                borderBottom="1px solid"
                borderColor={tokens.border}
              >
                <Text fontSize="13px" color={tokens.textMuted}>
                  {spec.label}
                </Text>
                <Text
                  fontFamily={FONT_STACKS.mono}
                  fontSize="12px"
                  fontWeight="500"
                  color={tokens.textPrimary}
                  textAlign="right"
                >
                  {spec.value}
                </Text>
              </Flex>
            ))}
          </Box>

          {/* Keyboard Shortcuts List */}
          <Heading
            as="h3"
            fontSize="13px"
            fontWeight="600"
            letterSpacing="0.06em"
            textTransform="uppercase"
            color={tokens.textSecondary}
            mb={3}
          >
            Keyboard Shortcuts
          </Heading>
          <Box borderTop="1px solid" borderColor={tokens.border}>
            {SHORTCUTS.map((item) => (
              <Flex
                key={item.keys}
                py={2.5}
                justify="space-between"
                align="center"
                gap={3}
                borderBottom="1px solid"
                borderColor={tokens.border}
              >
                <Text fontSize="13px" color={tokens.textSecondary}>
                  {item.action}
                </Text>
                <Box
                  as="kbd"
                  px={2}
                  py="2px"
                  borderRadius="4px"
                  border="1px solid"
                  borderColor={tokens.borderStrong}
                  bg={tokens.surface}
                  fontFamily={FONT_STACKS.mono}
                  fontSize="11px"
                  fontWeight="500"
                  color={tokens.textPrimary}
                  flexShrink={0}
                >
                  {item.keys}
                </Box>
              </Flex>
            ))}
          </Box>
        </Box>

        {/* Right Functional Column: Filterable 21-Language Runtime Index */}
        <Box>
          <Flex
            direction={{ base: "column", sm: "row" }}
            align={{ base: "stretch", sm: "center" }}
            justify="space-between"
            gap={3}
            mb={4}
          >
            <Box>
              <Heading
                as="h3"
                fontSize={{ base: "18px", md: "20px" }}
                fontWeight="600"
                letterSpacing="-0.02em"
              >
                Runtime Matrix
              </Heading>
              <Text fontSize="13px" color={tokens.textMuted}>
                Select any toolchain to load its starter buffer into the editor.
              </Text>
            </Box>

            <Input
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter runtimes..."
              aria-label="Filter runtime matrix"
              size="sm"
              w={{ base: "100%", sm: "210px" }}
              h="34px"
              bg={tokens.surface}
              color={tokens.textPrimary}
              border="1px solid"
              borderColor={tokens.borderStrong}
              borderRadius="6px"
              fontSize="13px"
              _placeholder={{ color: tokens.textMuted }}
              _focus={{ borderColor: tokens.accent, boxShadow: "none" }}
            />
          </Flex>

          {/* Category Filter Tabs */}
          <Flex
            gap={1.5}
            flexWrap="wrap"
            mb={4}
            role="tablist"
            aria-label="Runtime categories"
          >
            {LANGUAGE_CATEGORIES.map((cat) => {
              const isSelected = category === cat;
              return (
                <Button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  size="xs"
                  h="28px"
                  px={3}
                  borderRadius="6px"
                  border="1px solid"
                  borderColor={isSelected ? tokens.textPrimary : tokens.border}
                  bg={isSelected ? tokens.textPrimary : tokens.surface}
                  color={isSelected ? tokens.surface : tokens.textSecondary}
                  fontWeight="500"
                  fontSize="12px"
                  onClick={() => setCategory(cat)}
                  _hover={{
                    borderColor: tokens.textPrimary,
                    color: isSelected ? tokens.surface : tokens.textPrimary,
                  }}
                  transition="all 120ms ease"
                >
                  {cat}
                </Button>
              );
            })}
          </Flex>

          {/* Hairline Architectural Table */}
          <Box
            border="1px solid"
            borderColor={tokens.borderStrong}
            borderRadius="8px"
            bg={tokens.surface}
            overflow="hidden"
          >
            {/* Table Column Header */}
            <Grid
              templateColumns={{
                base: "minmax(0, 1.4fr) minmax(0, 1fr) 76px",
                md: "minmax(0, 1.4fr) minmax(0, 1fr) 90px 100px 84px",
              }}
              px={{ base: 3, md: 4 }}
              py={2.5}
              borderBottom="1px solid"
              borderColor={tokens.border}
              bg={tokens.subtle}
              fontFamily={FONT_STACKS.mono}
              fontSize="11px"
              fontWeight="600"
              letterSpacing="0.06em"
              textTransform="uppercase"
              color={tokens.textMuted}
            >
              <Text>Language</Text>
              <Text>Toolchain</Text>
              <Text display={{ base: "none", md: "block" }}>Entry</Text>
              <Text display={{ base: "none", md: "block" }}>Version</Text>
              <Text textAlign="right">Action</Text>
            </Grid>

            {filteredRuntimes.length === 0 ? (
              <Box py={8} px={4} textAlign="center">
                <Text fontSize="13px" color={tokens.textMuted}>
                  No runtimes match &ldquo;{filterText}&rdquo; in {category}.
                </Text>
              </Box>
            ) : (
              filteredRuntimes.map((item, idx) => {
                const isActive = item.id === activeLanguage;
                return (
                  <Grid
                    key={item.id}
                    templateColumns={{
                      base: "minmax(0, 1.4fr) minmax(0, 1fr) 76px",
                      md: "minmax(0, 1.4fr) minmax(0, 1fr) 90px 100px 84px",
                    }}
                    px={{ base: 3, md: 4 }}
                    py={2.5}
                    alignItems="center"
                    borderBottom={
                      idx === filteredRuntimes.length - 1 ? "none" : "1px solid"
                    }
                    borderColor={tokens.border}
                    bg={isActive ? tokens.accentTint : "transparent"}
                    _hover={{ bg: isActive ? tokens.accentTint : tokens.subtle }}
                    transition="background-color 100ms ease"
                  >
                    <Flex align="center" gap={2.5} minW={0}>
                      <Box
                        w="28px"
                        h="22px"
                        display="grid"
                        placeItems="center"
                        borderRadius="4px"
                        bg={isActive ? tokens.accent : tokens.subtle}
                        color={isActive ? tokens.accentFg : tokens.textSecondary}
                        fontFamily={FONT_STACKS.mono}
                        fontSize="10px"
                        fontWeight="600"
                        flexShrink={0}
                      >
                        {item.short}
                      </Box>
                      <Text
                        fontSize="13.5px"
                        fontWeight={isActive ? "600" : "500"}
                        color={tokens.textPrimary}
                        noOfLines={1}
                      >
                        {item.name}
                      </Text>
                    </Flex>

                    <Box minW={0}>
                      <Text fontSize="13px" color={tokens.textSecondary} noOfLines={1}>
                        {item.runtime}
                      </Text>
                      <Text
                        display={{ base: "block", md: "none" }}
                        fontFamily={FONT_STACKS.mono}
                        fontSize="11px"
                        color={tokens.textMuted}
                      >
                        {item.version}
                      </Text>
                    </Box>

                    <Text
                      display={{ base: "none", md: "block" }}
                      fontFamily={FONT_STACKS.mono}
                      fontSize="12px"
                      color={tokens.textMuted}
                    >
                      {item.file}
                    </Text>

                    <Text
                      display={{ base: "none", md: "block" }}
                      fontFamily={FONT_STACKS.mono}
                      fontSize="12px"
                      color={tokens.textSecondary}
                      sx={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {item.version}
                    </Text>

                    <Flex justify="flex-end">
                      <Button
                        type="button"
                        size="xs"
                        h="26px"
                        px={2.5}
                        borderRadius="5px"
                        variant={isActive ? "solid" : "outline"}
                        bg={isActive ? tokens.accent : "transparent"}
                        color={isActive ? tokens.accentFg : tokens.textPrimary}
                        borderColor={isActive ? tokens.accent : tokens.borderStrong}
                        fontWeight="500"
                        fontSize="12px"
                        onClick={() => handleLoadRuntime(item.id)}
                        _hover={{
                          bg: isActive ? tokens.accentHover : tokens.surface,
                          borderColor: isActive ? tokens.accentHover : tokens.textPrimary,
                        }}
                      >
                        {isActive ? "Active" : "Load"}
                      </Button>
                    </Flex>
                  </Grid>
                );
              })
            )}
          </Box>
        </Box>
      </Grid>
    </Box>
  );
};

export default RuntimeIndex;
