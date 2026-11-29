import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Input,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Text,
} from "@chakra-ui/react";
import { LANGUAGE_CATALOG, LANGUAGE_VERSIONS } from "../constants";
import { FONT_STACKS, getPalette } from "../theme";

const ALL_LANGUAGES = Object.keys(LANGUAGE_VERSIONS).map((id) => ({
  id,
  ...LANGUAGE_CATALOG[id],
}));

const LanguageSelector = ({ language, onSelect, isDark }) => {
  const tokens = getPalette(isDark);
  const current = LANGUAGE_CATALOG[language] || LANGUAGE_CATALOG.javascript;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const searchInputRef = useRef(null);
  const triggerRef = useRef(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_LANGUAGES;
    return ALL_LANGUAGES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.runtime.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const handleSelect = (langId) => {
    onSelect(langId);
    setIsOpen(false);
    setQuery("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      handleSelect(filtered[activeIndex].id);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <Popover
      isOpen={isOpen}
      onOpen={() => {
        setQuery("");
        setIsOpen(true);
      }}
      onClose={() => {
        setIsOpen(false);
        setQuery("");
      }}
      initialFocusRef={searchInputRef}
      placement="bottom-start"
      gutter={6}
    >
      <PopoverTrigger>
        <Button
          ref={triggerRef}
          type="button"
          h="34px"
          px={2.5}
          bg={tokens.subtle}
          color={tokens.textPrimary}
          border="1px solid"
          borderColor={isOpen ? tokens.accent : tokens.borderStrong}
          borderRadius="6px"
          fontWeight="500"
          fontSize="13px"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-label={`Select programming language, currently ${current.name} ${current.version}`}
          _hover={{ bg: tokens.hover, borderColor: tokens.borderStrong }}
          _active={{ bg: tokens.hover }}
          transition="background-color 120ms ease, border-color 120ms ease"
        >
          <Flex align="center" gap={2}>
            <Box
              as="span"
              px={1.5}
              py="1px"
              borderRadius="4px"
              bg={tokens.surface}
              border="1px solid"
              borderColor={tokens.border}
              fontFamily={FONT_STACKS.mono}
              fontSize="10px"
              fontWeight="600"
              letterSpacing="0.03em"
              color={tokens.accent}
            >
              {current.short}
            </Box>
            <Text as="span" fontWeight="600" fontSize="13px">
              {current.name}
            </Text>
            <Text
              as="span"
              display={{ base: "none", sm: "inline" }}
              fontFamily={FONT_STACKS.mono}
              fontSize="11px"
              color={tokens.textMuted}
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {current.version}
            </Text>
            <Box
              as="svg"
              w="12px"
              h="12px"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              color={tokens.textMuted}
              transform={isOpen ? "rotate(180deg)" : "rotate(0deg)"}
              transition="transform 140ms ease"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Box>
          </Flex>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        w={{ base: "290px", sm: "320px" }}
        bg={tokens.surface}
        border="1px solid"
        borderColor={tokens.borderStrong}
        borderRadius="8px"
        boxShadow="none"
        _focus={{ outline: "none" }}
      >
        <PopoverBody p={0}>
          <Box p={2} borderBottom="1px solid" borderColor={tokens.border}>
            <Input
              ref={searchInputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search language or runtime..."
              aria-label="Filter languages"
              size="sm"
              h="34px"
              px={2.5}
              bg={tokens.canvas}
              color={tokens.textPrimary}
              border="1px solid"
              borderColor={tokens.border}
              borderRadius="6px"
              fontSize="13px"
              _placeholder={{ color: tokens.textMuted }}
              _hover={{ borderColor: tokens.borderStrong }}
              _focus={{ borderColor: tokens.accent, boxShadow: "none" }}
            />
          </Box>

          <Box
            id={listId}
            role="listbox"
            aria-label="Supported programming languages"
            maxH="312px"
            overflowY="auto"
            p={1.5}
            sx={{
              scrollbarWidth: "thin",
              scrollbarColor: `${tokens.borderStrong} transparent`,
            }}
          >
            {filtered.length === 0 ? (
              <Box py={6} px={3} textAlign="center">
                <Text fontSize="13px" color={tokens.textMuted}>
                  No runtime matching &ldquo;{query}&rdquo;
                </Text>
              </Box>
            ) : (
              filtered.map((item, idx) => {
                const isSelected = item.id === language;
                const isHighlighted = idx === activeIndex;
                return (
                  <Flex
                    key={item.id}
                    role="option"
                    aria-selected={isSelected}
                    as="button"
                    type="button"
                    w="100%"
                    px={2.5}
                    py={2}
                    align="center"
                    justify="space-between"
                    gap={2}
                    borderRadius="6px"
                    bg={
                      isSelected
                        ? tokens.accentTint
                        : isHighlighted
                        ? tokens.subtle
                        : "transparent"
                    }
                    color={tokens.textPrimary}
                    textAlign="left"
                    cursor="pointer"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item.id)}
                    _hover={{ bg: isSelected ? tokens.accentTint : tokens.subtle }}
                    transition="background-color 90ms ease"
                  >
                    <Flex align="center" gap={2.5} minW={0}>
                      <Box
                        w="30px"
                        h="22px"
                        display="grid"
                        placeItems="center"
                        borderRadius="4px"
                        bg={isSelected ? tokens.accent : tokens.subtle}
                        color={isSelected ? tokens.accentFg : tokens.textSecondary}
                        fontFamily={FONT_STACKS.mono}
                        fontSize="10px"
                        fontWeight="600"
                        flexShrink={0}
                      >
                        {item.short}
                      </Box>
                      <Box minW={0}>
                        <Text fontSize="13px" fontWeight={isSelected ? "600" : "500"} noOfLines={1}>
                          {item.name}
                        </Text>
                        <Text fontSize="11px" color={tokens.textMuted} noOfLines={1}>
                          {item.runtime}
                        </Text>
                      </Box>
                    </Flex>
                    <Text
                      fontFamily={FONT_STACKS.mono}
                      fontSize="11px"
                      color={isSelected ? tokens.accent : tokens.textMuted}
                      flexShrink={0}
                      sx={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {item.version}
                    </Text>
                  </Flex>
                );
              })
            )}
          </Box>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
};

export default LanguageSelector;
