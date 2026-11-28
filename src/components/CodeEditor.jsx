import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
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

const CodeEditor = () => {
  const editorRef = useRef();
  const [value, setValue] = useState(CODE_SNIPPETS.javascript);
  const [language, setLanguage] = useState("javascript");

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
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
          borderRadius="20px"
          border="1px solid rgba(255,255,255,.08)"
          bg="#111119"
          boxShadow="0 24px 70px rgba(0,0,0,.28)"
        >
          <Flex h="56px" px={4} align="center" justify="space-between" borderBottom="1px solid rgba(255,255,255,.07)">
            <LanguageSelector language={language} onSelect={onSelect} />
            <Text display={{ base: "none", sm: "block" }} fontSize="xs" color="#77768a">
              main.{language === "cpp" ? "cpp" : language === "c" ? "c" : "code"}
            </Text>
          </Flex>

          <Box p={{ base: 1, md: 2 }}>
            <Editor
              height={{ base: "52vh", md: "62vh", lg: "68vh" }}
              theme="vs-dark"
              language={monacoLanguages[language] || language}
              value={value}
              onMount={onMount}
              onChange={(nextValue) => setValue(nextValue || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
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
              }}
            />
          </Box>
        </Box>

        <Output editorRef={editorRef} language={language} />
      </Grid>
    </MotionBox>
  );
};

export default CodeEditor;
