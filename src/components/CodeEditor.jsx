import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CODE_SNIPPETS } from "../constants";
import LanguageSelector from "./LanguageSelector";
import Output from "./Output";

const MotionBox = motion(Box);

const monacoLanguages = {
  c: "c",
  cpp: "cpp",
  bash: "shell",
  fsharp: "fsharp",
};

const CodeEditor = ({ isDark }) => {
  const editorRef = useRef();
  const [value, setValue] = useState(CODE_SNIPPETS.javascript);
  const [language, setLanguage] = useState("javascript");
  const [editorHeight, setEditorHeight] = useState(() => {
    if (typeof window === "undefined") return 520;
    return window.innerWidth < 992 ? 360 : Math.max(520, Math.round(window.innerHeight * 0.68));
  });

  useEffect(() => {
    const updateEditorHeight = () => {
      setEditorHeight(
        window.innerWidth < 992
          ? 360
          : Math.max(520, Math.round(window.innerHeight * 0.68))
      );
    };

    window.addEventListener("resize", updateEditorHeight);
    updateEditorHeight();
    return () => window.removeEventListener("resize", updateEditorHeight);
  }, []);

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.updateOptions({ readOnly: false, domReadOnly: false });
    setValue(editor.getValue());
    window.requestAnimationFrame(() => {
      editor.focus();
      editor.setPosition(editor.getPosition() || { lineNumber: 1, column: 1 });
    });
  };

  const onSelect = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setValue(CODE_SNIPPETS[selectedLanguage]);
  };

  return (
    <MotionBox
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Grid
        templateColumns={{ base: "1fr", lg: "minmax(0, 1.38fr) minmax(320px, .62fr)" }}
        gap={4}
      >
        <Box
          overflow="hidden"
          borderRadius="12px"
          border="1.5px solid"
          borderColor={isDark ? "#f2f0e8" : "#171714"}
          bg={isDark ? "#1c1c24" : "#fbfaf4"}
          boxShadow={`5px 5px 0 ${isDark ? "#f2f0e8" : "#171714"}`}
        >
          <Flex h={{ base: "52px", md: "56px" }} px={{ base: 2, md: 4 }} align="center" justify="space-between" borderBottom="1.5px solid" borderColor={isDark ? "#f2f0e8" : "#171714"}>
            <LanguageSelector language={language} onSelect={onSelect} isDark={isDark} />
            <Flex align="center" gap={2}>
              <Text display={{ base: "none", sm: "block" }} fontSize="xs" color={isDark ? "#aaaabd" : "#77768a"}>
                main.{language === "cpp" ? "cpp" : language === "c" ? "c" : "code"}
              </Text>
              <Button
                size="xs"
                h="30px"
                px={3}
                border="1px solid"
                borderColor={isDark ? "#f2f0e8" : "#171714"}
                borderRadius="7px"
                bg={isDark ? "#1c1c24" : "#fbfaf4"}
                color={isDark ? "#f2f0e8" : "#171714"}
                onClick={() => setValue(CODE_SNIPPETS[language])}
                _hover={{ bg: "#c7ff3d", color: "#171714" }}
              >
                Reset
              </Button>
            </Flex>
          </Flex>

          <Box p={{ base: 1, md: 2 }} w="100%">
            <Editor
              width="100%"
              height={editorHeight}
              theme={isDark ? "vs-dark" : "vs"}
              language={monacoLanguages[language] || language}
              value={value}
              onMount={onMount}
              onChange={(nextValue) => setValue(nextValue || "")}
              options={{
                readOnly: false,
                domReadOnly: false,
                minimap: { enabled: false },
                fontSize: 13,
                wordWrap: "on",
                lineNumbers: "on",
                fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, monospace",
                lineHeight: 22,
                padding: { top: 18, bottom: 18 },
                scrollBeyondLastLine: false,
                smoothScrolling: true,
                cursorSmoothCaretAnimation: "on",
                cursorBlinking: "smooth",
                roundedSelection: true,
                renderLineHighlight: "gutter",
                bracketPairColorization: { enabled: true },
                automaticLayout: true,
                tabSize: 2,
                contextmenu: true,
              }}
            />
          </Box>
        </Box>

        <Output editorRef={editorRef} language={language} isDark={isDark} />
      </Grid>
    </MotionBox>
  );
};

export default CodeEditor;
