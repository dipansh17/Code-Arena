import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Button, Flex, Grid, Text, useToast } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import { executeCode } from "../api";
import { CODE_SNIPPETS, LANGUAGE_CATALOG, WORKBENCH_DRILLS } from "../constants";
import { FONT_STACKS, PALETTE, getPalette } from "../theme";
import LanguageSelector from "./LanguageSelector";
import Output from "./Output";

const DRAFT_PREFIX = "code-arena:draft:";
const FONT_SIZE_KEY = "code-arena:font-size";

const readStoredDraft = (lang) => {
  try {
    const saved = window.localStorage.getItem(`${DRAFT_PREFIX}${lang}`);
    return saved !== null ? saved : CODE_SNIPPETS[lang] || "";
  } catch {
    return CODE_SNIPPETS[lang] || "";
  }
};

const writeStoredDraft = (lang, code) => {
  try {
    if (code === CODE_SNIPPETS[lang]) {
      window.localStorage.removeItem(`${DRAFT_PREFIX}${lang}`);
    } else {
      window.localStorage.setItem(`${DRAFT_PREFIX}${lang}`, code);
    }
  } catch {
    // Ignore storage quota errors
  }
};

const defineArenaThemes = (monaco) => {
  monaco.editor.defineTheme("arena-light", {
    base: "vs",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": PALETTE.light.monacoBg,
      "editor.foreground": PALETTE.light.textPrimary,
      "editorGutter.background": PALETTE.light.monacoGutter,
      "editor.lineHighlightBackground": PALETTE.light.monacoLineHighlight,
      "editorLineNumber.foreground": "#9E9B90",
      "editorLineNumber.activeForeground": PALETTE.light.textPrimary,
      "editor.selectionBackground": PALETTE.light.monacoSelection,
      "editorCursor.foreground": PALETTE.light.accent,
      "editorIndentGuide.background1": "#EAE7DE",
      "editorIndentGuide.activeBackground1": "#CBC6B8",
    },
  });

  monaco.editor.defineTheme("arena-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": PALETTE.dark.monacoBg,
      "editor.foreground": PALETTE.dark.textPrimary,
      "editorGutter.background": PALETTE.dark.monacoGutter,
      "editor.lineHighlightBackground": PALETTE.dark.monacoLineHighlight,
      "editorLineNumber.foreground": "#5A5F6D",
      "editorLineNumber.activeForeground": PALETTE.dark.textPrimary,
      "editor.selectionBackground": PALETTE.dark.monacoSelection,
      "editorCursor.foreground": PALETTE.dark.accent,
      "editorIndentGuide.background1": "#262932",
      "editorIndentGuide.activeBackground1": "#3D4250",
    },
  });
};

const IDLE_RUN_STATE = {
  status: "idle",
  stdout: "",
  stderr: "",
  outputLines: [],
  durationMs: null,
};

const CodeEditor = ({ language, onLanguageChange, isDark, onUsageUpdate }) => {
  const tokens = getPalette(isDark);
  const toast = useToast();
  const meta = LANGUAGE_CATALOG[language] || LANGUAGE_CATALOG.javascript;

  const editorRef = useRef(null);
  const runCodeRef = useRef(() => {});
  const pendingDrillRef = useRef(null);

  const [value, setValue] = useState(() => readStoredDraft(language));
  const [activeDrill, setActiveDrill] = useState("starter");
  const [copiedCode, setCopiedCode] = useState(false);
  const [cursorPos, setCursorPos] = useState({ lineNumber: 1, column: 1 });
  const [runState, setRunState] = useState(IDLE_RUN_STATE);
  const [fontSize, setFontSize] = useState(() => {
    try {
      const saved = Number(window.localStorage.getItem(FONT_SIZE_KEY));
      return saved === 15 ? 15 : 13;
    } catch {
      return 13;
    }
  });
  const [editorHeight, setEditorHeight] = useState(() => {
    if (typeof window === "undefined") return 500;
    return window.innerWidth < 992
      ? 340
      : Math.max(480, Math.min(620, Math.round(window.innerHeight * 0.6)));
  });

  // Sync buffer whenever active language changes externally (e.g. from RuntimeIndex)
  useEffect(() => {
    const pending = pendingDrillRef.current;
    if (pending && pending.language === language) {
      pendingDrillRef.current = null;
      setValue(pending.code);
      setActiveDrill(pending.id);
      setRunState(IDLE_RUN_STATE);
      return;
    }
    setValue(readStoredDraft(language));
    setActiveDrill("starter");
    setRunState(IDLE_RUN_STATE);
  }, [language]);

  useEffect(() => {
    const updateHeight = () => {
      setEditorHeight(
        window.innerWidth < 992
          ? 340
          : Math.max(480, Math.min(620, Math.round(window.innerHeight * 0.6)))
      );
    };
    window.addEventListener("resize", updateHeight);
    updateHeight();
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const runCode = useCallback(async () => {
    const sourceCode = editorRef.current?.getValue() ?? value;
    if (!sourceCode.trim()) {
      toast({
        title: "Buffer is empty",
        description: "Write or load a snippet before running.",
        status: "warning",
        duration: 2800,
      });
      return;
    }

    const startedAt = performance.now();
    setRunState({
      status: "running",
      stdout: "",
      stderr: "",
      outputLines: [],
      durationMs: null,
    });

    try {
      const execution = await executeCode(language, sourceCode);
      const elapsedMs = Math.round(performance.now() - startedAt);
      if (execution.usage && onUsageUpdate) {
        onUsageUpdate(execution.usage);
      }

      const result = execution.run || {};
      const stdoutText = result.stdout ?? (result.stderr ? "" : result.output || "");
      const stderrText = result.stderr || "";
      const combined = (result.output || `${stdoutText}${stderrText}`).replace(/\n$/, "");
      const hasError = Boolean(stderrText.trim());

      setRunState({
        status: hasError ? "error" : "success",
        stdout: stdoutText,
        stderr: stderrText,
        outputLines: combined ? combined.split("\n") : [],
        durationMs: elapsedMs,
      });
    } catch (error) {
      const elapsedMs = Math.round(performance.now() - startedAt);
      if (error.response?.data?.usage && onUsageUpdate) {
        onUsageUpdate(error.response.data.usage);
      }
      const message =
        error.response?.data?.message || error.message || "Unable to execute code";
      setRunState({
        status: "error",
        stdout: "",
        stderr: message,
        outputLines: [message],
        durationMs: elapsedMs,
      });
    }
  }, [language, onUsageUpdate, toast, value]);

  useEffect(() => {
    runCodeRef.current = runCode;
  }, [runCode]);

  const handleReset = useCallback(() => {
    const defaultCode = CODE_SNIPPETS[language] || "";
    setValue(defaultCode);
    writeStoredDraft(language, defaultCode);
    setActiveDrill("starter");
    setRunState(IDLE_RUN_STATE);
    editorRef.current?.focus();
  }, [language]);

  // Global keyboard shortcuts for execution & reset
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        runCodeRef.current();
      } else if (event.altKey && event.shiftKey && event.key.toLowerCase() === "r") {
        event.preventDefault();
        handleReset();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleReset]);

  const handleEditorMount = (editor, monaco) => {
    editorRef.current = editor;
    editor.updateOptions({ readOnly: false, domReadOnly: false });

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runCodeRef.current();
    });

    editor.onDidChangeCursorPosition((event) => {
      setCursorPos({
        lineNumber: event.position.lineNumber,
        column: event.position.column,
      });
    });
  };

  const handleCodeChange = (nextValue) => {
    const safeValue = nextValue ?? "";
    setValue(safeValue);
    writeStoredDraft(language, safeValue);
  };

  const handleSelectDrill = (drill) => {
    setActiveDrill(drill.id);
    if (drill.id === "starter") {
      const starter = CODE_SNIPPETS[language] || "";
      setValue(starter);
      writeStoredDraft(language, starter);
      setRunState(IDLE_RUN_STATE);
      return;
    }

    if (drill.snippets[language]) {
      const nextCode = drill.snippets[language];
      setValue(nextCode);
      writeStoredDraft(language, nextCode);
      setRunState(IDLE_RUN_STATE);
      return;
    }

    // Switch to the first supported language for this drill if current runtime doesn't have it
    const fallbackLang = Object.keys(drill.snippets)[0];
    if (fallbackLang) {
      const nextCode = drill.snippets[fallbackLang];
      writeStoredDraft(fallbackLang, nextCode);
      pendingDrillRef.current = {
        id: drill.id,
        language: fallbackLang,
        code: nextCode,
      };
      onLanguageChange(fallbackLang);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const toggleFontSize = () => {
    const next = fontSize === 13 ? 15 : 13;
    setFontSize(next);
    try {
      window.localStorage.setItem(FONT_SIZE_KEY, String(next));
    } catch {
      // Ignore storage error
    }
  };

  const lineCount = value ? value.split("\n").length : 1;
  const isModified = value !== (CODE_SNIPPETS[language] || "");

  return (
    <Box id="workbench">
      {/* Workbench Context Strip: Purposeful Drill Switcher */}
      <Flex
        mb={3}
        align={{ base: "flex-start", md: "center" }}
        justify="space-between"
        direction={{ base: "column", md: "row" }}
        gap={3}
      >
        <Flex align="center" gap={2} flexWrap="wrap" role="group" aria-label="Buffer presets">
          <Text
            fontFamily={FONT_STACKS.mono}
            fontSize="11px"
            fontWeight="600"
            letterSpacing="0.06em"
            textTransform="uppercase"
            color={tokens.textMuted}
            mr={1}
          >
            Preset:
          </Text>
          {WORKBENCH_DRILLS.map((drill) => {
            const isActive = activeDrill === drill.id;
            return (
              <Button
                key={drill.id}
                type="button"
                size="xs"
                h="28px"
                px={2.5}
                borderRadius="6px"
                border="1px solid"
                borderColor={isActive ? tokens.accent : tokens.border}
                bg={isActive ? tokens.accentTint : tokens.surface}
                color={isActive ? tokens.accent : tokens.textSecondary}
                fontWeight={isActive ? "600" : "500"}
                fontSize="12px"
                aria-pressed={isActive}
                onClick={() => handleSelectDrill(drill)}
                _hover={{
                  borderColor: isActive ? tokens.accent : tokens.borderStrong,
                  color: isActive ? tokens.accent : tokens.textPrimary,
                }}
                transition="all 120ms ease"
              >
                {drill.label}
              </Button>
            );
          })}
        </Flex>

        <Text
          fontFamily={FONT_STACKS.mono}
          fontSize="11px"
          color={tokens.textMuted}
          sx={{ fontVariantNumeric: "tabular-nums" }}
        >
          {meta.runtime} · {meta.version} · {meta.category}
        </Text>
      </Flex>

      {/* Primary Split-Pane Instrument Frame */}
      <Box
        border="1px solid"
        borderColor={tokens.borderStrong}
        borderRadius="10px"
        bg={tokens.surface}
        overflow="hidden"
      >
        <Grid
          templateColumns={{
            base: "1fr",
            lg: "minmax(0, 1.42fr) minmax(340px, 0.78fr)",
          }}
        >
          {/* Left Pane: Source Buffer */}
          <Flex
            direction="column"
            minW={0}
            borderRight={{ base: "none", lg: "1px solid" }}
            borderBottom={{ base: "1px solid", lg: "none" }}
            borderColor={tokens.border}
          >
            {/* Editor Header Rail */}
            <Flex
              h="48px"
              px={{ base: 2.5, md: 4 }}
              align="center"
              justify="space-between"
              gap={2}
              borderBottom="1px solid"
              borderColor={tokens.border}
              bg={tokens.surface}
            >
              <Flex align="center" gap={2.5} minW={0}>
                <LanguageSelector
                  language={language}
                  onSelect={onLanguageChange}
                  isDark={isDark}
                />
                <Flex
                  display={{ base: "none", sm: "flex" }}
                  align="center"
                  gap={1.5}
                  minW={0}
                >
                  <Text
                    fontFamily={FONT_STACKS.mono}
                    fontSize="12px"
                    color={tokens.textSecondary}
                    noOfLines={1}
                  >
                    {meta.file}
                  </Text>
                  {isModified && (
                    <Box
                      w="6px"
                      h="6px"
                      borderRadius="full"
                      bg={tokens.accent}
                      title="Modified from starter"
                      aria-label="Modified from starter"
                    />
                  )}
                </Flex>
              </Flex>

              <Flex align="center" gap={1}>
                <Button
                  type="button"
                  size="xs"
                  h="30px"
                  px={2}
                  variant="ghost"
                  color={tokens.textSecondary}
                  fontFamily={FONT_STACKS.mono}
                  fontSize="11px"
                  borderRadius="6px"
                  aria-label={`Toggle editor font size, currently ${fontSize} pixels`}
                  _hover={{ bg: tokens.subtle, color: tokens.textPrimary }}
                  onClick={toggleFontSize}
                >
                  {fontSize}px
                </Button>

                <Button
                  type="button"
                  size="xs"
                  h="30px"
                  px={2.5}
                  variant="ghost"
                  color={copiedCode ? tokens.success : tokens.textSecondary}
                  fontWeight="500"
                  borderRadius="6px"
                  _hover={{ bg: tokens.subtle, color: tokens.textPrimary }}
                  onClick={handleCopyCode}
                >
                  {copiedCode ? "Copied" : "Copy"}
                </Button>

                <Button
                  type="button"
                  size="xs"
                  h="30px"
                  px={2.5}
                  variant="ghost"
                  color={tokens.textSecondary}
                  fontWeight="500"
                  borderRadius="6px"
                  isDisabled={!isModified && activeDrill === "starter"}
                  _hover={{ bg: tokens.subtle, color: tokens.textPrimary }}
                  onClick={handleReset}
                >
                  Reset
                </Button>

                {/* Mobile/Tablet Quick Run Button so users don't scroll down to execute */}
                <Button
                  type="button"
                  display={{ base: "inline-flex", lg: "none" }}
                  size="xs"
                  h="30px"
                  px={3}
                  ml={1}
                  borderRadius="6px"
                  bg={tokens.accent}
                  color={tokens.accentFg}
                  fontWeight="600"
                  isDisabled={runState.status === "running"}
                  onClick={runCode}
                  _hover={{ bg: tokens.accentHover }}
                >
                  {runState.status === "running" ? "Running…" : "Run"}
                </Button>
              </Flex>
            </Flex>

            {/* Monaco Editor Surface */}
            <Box w="100%" flex="1" bg={tokens.monacoBg}>
              <Editor
                width="100%"
                height={editorHeight}
                theme={isDark ? "arena-dark" : "arena-light"}
                language={meta.monaco || language}
                value={value}
                beforeMount={defineArenaThemes}
                onMount={handleEditorMount}
                onChange={handleCodeChange}
                options={{
                  readOnly: false,
                  domReadOnly: false,
                  minimap: { enabled: false },
                  fontSize,
                  wordWrap: "on",
                  lineNumbers: "on",
                  fontFamily: FONT_STACKS.mono,
                  fontLigatures: true,
                  lineHeight: Math.round(fontSize * 1.65),
                  padding: { top: 16, bottom: 16 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorBlinking: "smooth",
                  renderLineHighlight: "all",
                  renderWhitespace: "selection",
                  bracketPairColorization: { enabled: true },
                  automaticLayout: true,
                  tabSize: 2,
                  overviewRulerBorder: false,
                  hideCursorInOverviewRuler: true,
                }}
              />
            </Box>

            {/* Editor Status Rail */}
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
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              <Flex align="center" gap={3}>
                <Text>
                  Ln {cursorPos.lineNumber}, Col {cursorPos.column}
                </Text>
                <Text display={{ base: "none", sm: "block" }}>
                  {lineCount} {lineCount === 1 ? "line" : "lines"}
                </Text>
              </Flex>
              <Flex align="center" gap={3}>
                <Text display={{ base: "none", sm: "block" }}>
                  {isModified ? "Draft saved locally" : "Clean starter"}
                </Text>
                <Text>Ctrl/⌘+K languages</Text>
              </Flex>
            </Flex>
          </Flex>

          {/* Right Pane: Console Output */}
          <Output
            language={language}
            isDark={isDark}
            runState={runState}
            onRun={runCode}
            onClear={() => setRunState(IDLE_RUN_STATE)}
          />
        </Grid>
      </Box>
    </Box>
  );
};

export default CodeEditor;
