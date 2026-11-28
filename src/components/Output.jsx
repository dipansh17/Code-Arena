import { useState } from "react";
import { Box, Button, Flex, Spinner, Text, useToast } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { executeCode } from "../api";

const MotionBox = motion(Box);

const Output = ({ editorRef, language }) => {
  const toast = useToast();
  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const runCode = async () => {
    const sourceCode = editorRef.current?.getValue();
    if (!sourceCode?.trim()) {
      toast({ title: "Add some code first", status: "warning", duration: 3000 });
      return;
    }

    try {
      setIsLoading(true);
      setOutput(null);
      const { run: result } = await executeCode(language, sourceCode);
      const hasError = Boolean(result.stderr);
      setIsError(hasError);
      setOutput((result.output || "").replace(/\n$/, "").split("\n"));
    } catch (error) {
      setIsError(true);
      setOutput([error.response?.data?.message || error.message || "Unable to run code"]);
      toast({
        title: "Execution failed",
        description: error.response?.data?.message || error.message || "Unable to run code",
        status: "error",
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MotionBox
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
      overflow="hidden"
      borderRadius="20px"
      border="1px solid rgba(255,255,255,.08)"
      bg="#111119"
      boxShadow="0 24px 70px rgba(0,0,0,.24)"
    >
      <Flex h="56px" px={4} align="center" justify="space-between" borderBottom="1px solid rgba(255,255,255,.07)">
        <HStackLabel />
        <Flex align="center" gap={2}>
          {output && (
            <Button
              variant="ghost"
              size="sm"
              color="#77768a"
              _hover={{ bg: "rgba(255,255,255,.06)", color: "white" }}
              onClick={() => { setOutput(null); setIsError(false); }}
            >
              Clear
            </Button>
          )}
          <Button
            h="38px"
            px={5}
            borderRadius="12px"
            bg="linear-gradient(135deg,#7c3aed,#5b21b6)"
            color="white"
            boxShadow="0 10px 28px rgba(124,58,237,.25)"
            _hover={{ transform: "translateY(-1px)", boxShadow: "0 14px 32px rgba(124,58,237,.35)" }}
            _active={{ transform: "translateY(0)" }}
            isDisabled={isLoading}
            onClick={runCode}
          >
            {isLoading ? <Spinner size="sm" mr={2} /> : <Text mr={2}>▶</Text>}
            Run
          </Button>
        </Flex>
      </Flex>

      <Box
        h={{ base: "260px", lg: "calc(68vh - 56px)" }}
        minH="260px"
        p={{ base: 4, md: 5 }}
        overflowY="auto"
        fontFamily="JetBrains Mono, SFMono-Regular, Consolas, monospace"
        fontSize="13px"
        lineHeight="1.8"
        color={isError ? "#fb7185" : "#d7d6e3"}
        sx={{ scrollbarWidth: "thin", scrollbarColor: "#343442 transparent" }}
      >
        {output ? (
          output.map((line, index) => (
            <Text key={`${index}-${line}`} whiteSpace="pre-wrap" minH="23px">
              {line || " "}
            </Text>
          ))
        ) : (
          <Flex h="100%" direction="column" align="center" justify="center" color="#686779" textAlign="center">
            <MotionBox
              mb={4}
              w="54px"
              h="54px"
              borderRadius="18px"
              border="1px solid rgba(167,139,250,.18)"
              bg="rgba(139,92,246,.08)"
              display="grid"
              placeItems="center"
              fontSize="21px"
              animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              ◡̈
            </MotionBox>
            <Text fontWeight="700" color="#9695a7" mb={1}>Ready when you are</Text>
            <Text fontSize="11px">Hit Run to see the magic happen.</Text>
          </Flex>
        )}
      </Box>
    </MotionBox>
  );
};

const HStackLabel = () => (
  <Flex align="center" gap={3}>
    <Box w="9px" h="9px" borderRadius="full" bg="#34d399" boxShadow="0 0 10px rgba(52,211,153,.7)" />
    <Text fontSize="sm" fontWeight="700" color="#e9e8ef">Output</Text>
  </Flex>
);

export default Output;
