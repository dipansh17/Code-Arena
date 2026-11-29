import { useState } from "react";
import { Box, Button, Flex, Spinner, Text } from "@chakra-ui/react";
import { LANGUAGE_CATALOG } from "../constants";
import { FONT_STACKS, getPalette } from "../theme";

const Output = ({
  language,
  isDark,
  runState,
  onRun,
  onClear,
}) => {
  const tokens = getPalette(isDark);
  const meta = LANGUAGE_CATALOG[language] || LANGUAGE_CATALOG.javascript;
  const [copied, setCopied] = useState(false);

  const { status, stdout, stderr, outputLines, durationMs } = runState;
  const isRunning = status === "running";
  const hasOutput = status === "success" || status === "error";

  const handleCopyOutput = async () => {
    const text = (outputLines || []).join("\n");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <Flex
      direction="column"
      bg={tokens.surface}
      minH={{ base: "260px", lg: "100%" }}
      position="relative"
    >
      {/* Subtle 2px top progress bar during execution */}
      {isRunning && (
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          h="2px"
          bg={tokens.accentTint}
          overflow="hidden"
          zIndex={2}
          aria-hidden="true"
        >
          <Box
            h="100%"
            w="40%"
            bg={tokens.accent}
            sx={{
              "@keyframes scan": {
                "0%": { transform: "translateX(-100%)" },
                "100%": { transform: "translateX(350%)" },
              },
              animation: "scan 1.1s ease-in-out infinite",
            }}
          />
        </Box>
      )}

      {/* Output Header Rail */}
      <Flex
        h="48px"
        px={{ base: 3, md: 4 }}
        align="center"
        justify="space-between"
        gap={2}
        borderBottom="1px solid"
        borderColor={tokens.border}
        bg={tokens.surface}
      >
        <Flex align="center" gap={2.5} minW={0}>
          <Text
            fontSize="12px"
            fontWeight="600"
            letterSpacing="0.06em"
            textTransform="uppercase"
            color={tokens.textSecondary}
          >
            Console
          </Text>

          <StatusBadge
            status={status}
            durationMs={durationMs}
            tokens={tokens}
          />
        </Flex>

        <Flex align="center" gap={1.5}>
          {hasOutput && outputLines?.length > 0 && (
            <Button
              type="button"
              size="xs"
              h="30px"
              px={2.5}
              variant="ghost"
              color={copied ? tokens.success : tokens.textSecondary}
              fontWeight="500"
              borderRadius="6px"
              _hover={{ bg: tokens.subtle, color: tokens.textPrimary }}
              onClick={handleCopyOutput}
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          )}

          {hasOutput && (
            <Button
              type="button"
              size="xs"
              h="30px"
              px={2.5}
              variant="ghost"
              color={tokens.textSecondary}
              fontWeight="500"
              borderRadius="6px"
              _hover={{ bg: tokens.subtle, color: tokens.textPrimary }}
              onClick={onClear}
            >
              Clear
            </Button>
          )}

          <Button
            type="button"
            h="34px"
            px={3.5}
            borderRadius="6px"
            bg={tokens.accent}
            color={tokens.accentFg}
            fontSize="13px"
            fontWeight="600"
            isDisabled={isRunning}
            aria-busy={isRunning}
            onClick={onRun}
            _hover={{ bg: tokens.accentHover }}
            _active={{ transform: "translateY(1px)" }}
            _disabled={{ opacity: 0.7, cursor: "not-allowed" }}
            transition="background-color 120ms ease, transform 80ms ease"
          >
            <Flex align="center" gap={2}>
              {isRunning ? (
                <Spinner size="xs" speed="0.65s" />
              ) : (
                <Box
                  as="svg"
                  w="11px"
                  h="11px"
                  viewBox="0 0 12 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2.5 1.8L10.2 6L2.5 10.2V1.8Z" />
                </Box>
              )}
              <Text as="span">{isRunning ? "Running" : "Run"}</Text>
              {!isRunning && (
                <Text
                  as="span"
                  display={{ base: "none", xl: "inline" }}
                  fontFamily={FONT_STACKS.mono}
                  fontSize="10px"
                  opacity={0.85}
                >
                  ⌘↵
                </Text>
              )}
            </Flex>
          </Button>
        </Flex>
      </Flex>

      {/* Output Stream Viewport */}
      <Box
        flex="1"
        minH={{ base: "210px", lg: "0" }}
        maxH={{ base: "340px", lg: "560px" }}
        overflowY="auto"
        p={{ base: 3.5, md: 4 }}
        fontFamily={FONT_STACKS.mono}
        fontSize="13px"
        lineHeight="1.65"
        role="region"
        aria-label="Execution output"
        aria-live="polite"
        sx={{
          scrollbarWidth: "thin",
          scrollbarColor: `${tokens.borderStrong} transparent`,
        }}
      >
        {status === "idle" && (
          <Flex
            h="100%"
            minH="180px"
            direction="column"
            align="flex-start"
            justify="center"
            px={{ base: 1, md: 3 }}
            maxW="320px"
          >
            <Text
              fontFamily={FONT_STACKS.mono}
              fontSize="11px"
              fontWeight="600"
              letterSpacing="0.06em"
              textTransform="uppercase"
              color={tokens.accent}
              mb={1.5}
            >
              Ready · {meta.runtime} {meta.version}
            </Text>
            <Text
              fontFamily={FONT_STACKS.sans}
              fontSize="14px"
              fontWeight="500"
              color={tokens.textPrimary}
              mb={1}
            >
              Standard output &amp; diagnostics appear here.
            </Text>
            <Text
              fontFamily={FONT_STACKS.sans}
              fontSize="13px"
              color={tokens.textMuted}
              lineHeight="1.5"
            >
              Press{" "}
              <Box
                as="kbd"
                px={1.5}
                py="1px"
                border="1px solid"
                borderColor={tokens.borderStrong}
                borderRadius="4px"
                bg={tokens.subtle}
                fontFamily={FONT_STACKS.mono}
                fontSize="11px"
                color={tokens.textPrimary}
              >
                Ctrl/⌘ + Enter
              </Box>{" "}
              inside the editor or click Run to execute{" "}
              <Text as="span" fontFamily={FONT_STACKS.mono} fontSize="12px">
                {meta.file}
              </Text>
              .
            </Text>
          </Flex>
        )}

        {isRunning && (
          <Flex
            h="100%"
            minH="180px"
            align="center"
            gap={3}
            px={{ base: 1, md: 3 }}
            color={tokens.textSecondary}
          >
            <Spinner size="sm" color={tokens.accent} speed="0.65s" />
            <Box>
              <Text fontFamily={FONT_STACKS.sans} fontSize="13px" fontWeight="500" color={tokens.textPrimary}>
                Executing {meta.file}…
              </Text>
              <Text fontFamily={FONT_STACKS.mono} fontSize="11px" color={tokens.textMuted}>
                Dispatching to {meta.runtime} sandbox
              </Text>
            </Box>
          </Flex>
        )}

        {hasOutput && (
          <Box>
            {stdout ? (
              <Box mb={stderr ? 4 : 0}>
                {stderr && (
                  <Text
                    fontSize="10px"
                    fontWeight="600"
                    letterSpacing="0.08em"
                    textTransform="uppercase"
                    color={tokens.textMuted}
                    mb={1.5}
                  >
                    STDOUT
                  </Text>
                )}
                {stdout.replace(/\n$/, "").split("\n").map((line, index) => (
                  <Flex key={`out-${index}`} gap={3} align="baseline">
                    <Text
                      as="span"
                      w="22px"
                      flexShrink={0}
                      textAlign="right"
                      fontSize="11px"
                      color={tokens.textMuted}
                      userSelect="none"
                      sx={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {index + 1}
                    </Text>
                    <Text
                      as="pre"
                      m={0}
                      fontFamily={FONT_STACKS.mono}
                      fontSize="13px"
                      whiteSpace="pre-wrap"
                      wordBreak="break-word"
                      color={tokens.textPrimary}
                    >
                      {line || " "}
                    </Text>
                  </Flex>
                ))}
              </Box>
            ) : null}

            {stderr ? (
              <Box
                p={3}
                borderRadius="6px"
                bg={tokens.errorTint}
                border="1px solid"
                borderColor={tokens.error}
              >
                <Text
                  fontSize="10px"
                  fontWeight="600"
                  letterSpacing="0.08em"
                  textTransform="uppercase"
                  color={tokens.error}
                  mb={1.5}
                >
                  STDERR / DIAGNOSTICS
                </Text>
                <Text
                  as="pre"
                  m={0}
                  fontFamily={FONT_STACKS.mono}
                  fontSize="12.5px"
                  lineHeight="1.6"
                  whiteSpace="pre-wrap"
                  wordBreak="break-word"
                  color={tokens.error}
                >
                  {stderr.replace(/\n$/, "")}
                </Text>
              </Box>
            ) : null}

            {!stdout && !stderr && (
              <Text fontSize="13px" color={tokens.textMuted} fontStyle="italic">
                Process finished with empty output.
              </Text>
            )}
          </Box>
        )}
      </Box>

      {/* Output Footer Rail */}
      <Flex
        h="34px"
        px={{ base: 3, md: 4 }}
        align="center"
        justify="space-between"
        borderTop="1px solid"
        borderColor={tokens.border}
        bg={tokens.subtle}
        fontFamily={FONT_STACKS.mono}
        fontSize="11px"
        color={tokens.textMuted}
      >
        <Text>Sandbox · 30s timeout</Text>
        <Text sx={{ fontVariantNumeric: "tabular-nums" }}>1 MB max payload</Text>
      </Flex>
    </Flex>
  );
};

const StatusBadge = ({ status, durationMs, tokens }) => {
  if (status === "idle") {
    return (
      <Text
        fontFamily={FONT_STACKS.mono}
        fontSize="11px"
        color={tokens.textMuted}
      >
        Idle
      </Text>
    );
  }

  if (status === "running") {
    return (
      <Text
        fontFamily={FONT_STACKS.mono}
        fontSize="11px"
        fontWeight="500"
        color={tokens.accent}
      >
        Running…
      </Text>
    );
  }

  const isErr = status === "error";
  return (
    <Flex
      align="center"
      gap={1.5}
      px={2}
      py="2px"
      borderRadius="4px"
      bg={isErr ? tokens.errorTint : tokens.successTint}
      color={isErr ? tokens.error : tokens.success}
      fontFamily={FONT_STACKS.mono}
      fontSize="11px"
      fontWeight="600"
      sx={{ fontVariantNumeric: "tabular-nums" }}
    >
      <Box
        w="6px"
        h="6px"
        borderRadius="full"
        bg="currentColor"
        aria-hidden="true"
      />
      <Text as="span">{isErr ? "Error" : "Exited 0"}</Text>
      {typeof durationMs === "number" && (
        <Text as="span" opacity={0.85}>
          · {durationMs} ms
        </Text>
      )}
    </Flex>
  );
};

export default Output;
