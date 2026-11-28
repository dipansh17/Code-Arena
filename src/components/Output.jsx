import { useEffect, useState } from "react";
import { Box, Button, Flex, Spinner, Text, useToast } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { executeCode, getExecutionUsage } from "../api";

const MotionBox = motion(Box);

const Output = ({ editorRef, language, isDark }) => {
  const toast = useToast();
  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [usage, setUsage] = useState({ used: 0, limit: 50, remaining: 50 });

  useEffect(() => {
    getExecutionUsage()
      .then(setUsage)
      .catch(() => {});
  }, []);

  const runCode = async () => {
    const sourceCode = editorRef.current?.getValue();
    if (!sourceCode?.trim()) {
      toast({ title: "Add some code first", status: "warning", duration: 3000 });
      return;
    }

    try {
      setIsLoading(true);
      setOutput(null);
      const execution = await executeCode(language, sourceCode);
      const { run: result } = execution;
      if (execution.usage) setUsage(execution.usage);
      const hasError = Boolean(result.stderr);
      setIsError(hasError);
      setOutput((result.output || "").replace(/\n$/, "").split("\n"));
    } catch (error) {
      if (error.response?.data?.usage) setUsage(error.response.data.usage);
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
      borderRadius="12px"
      border="1.5px solid"
      borderColor={isDark ? "#f2f0e8" : "#171714"}
      bg={isDark ? "#1c1c24" : "#fbfaf4"}
      boxShadow={`5px 5px 0 ${isDark ? "#f2f0e8" : "#171714"}`}
    >
      <Flex h={{ base: "64px", md: "56px" }} px={{ base: 2, md: 4 }} align="center" justify="space-between" borderBottom="1.5px solid" borderColor={isDark ? "#f2f0e8" : "#171714"}>
        <UsageLabel usage={usage} isDark={isDark} />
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
            px={{ base: 3, md: 5 }}
            borderRadius="12px"
            bg="#171714"
            color="white"
            border="1.5px solid #171714"
            boxShadow="3px 3px 0 #b7d82b"
            _hover={{ transform: "translate(-1px,-1px)", boxShadow: "4px 4px 0 #b7d82b" }}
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
        h={{ base: "240px", lg: "calc(68vh - 56px)" }}
        minH={{ base: "240px", lg: "300px" }}
        p={{ base: 4, md: 5 }}
        overflowY="auto"
        fontFamily="JetBrains Mono, SFMono-Regular, Consolas, monospace"
        fontSize="13px"
        lineHeight="1.8"
        color={isError ? "#ff6b6b" : (isDark ? "#f2f0e8" : "#171714")}
        sx={{ scrollbarWidth: "thin", scrollbarColor: "#343442 transparent" }}
      >
        {output ? (
          output.map((line, index) => (
            <Text key={`${index}-${line}`} whiteSpace="pre-wrap" minH="23px">
              {line || " "}
            </Text>
          ))
        ) : (
          <Flex h="100%" direction="column" align="center" justify="center" color="#777769" textAlign="center">
            <MotionBox
              mb={4}
              w="54px"
              h="54px"
              borderRadius="18px"
              border="1.5px solid #171714"
              bg="#c7ff3d"
              display="grid"
              placeItems="center"
              fontSize="21px"
              animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              &gt;
            </MotionBox>
            <Text fontWeight="900" color="#171714" mb={1}>No output yet</Text>
            <Text fontFamily="monospace" fontSize="11px">Run the file to get stdout here.</Text>
          </Flex>
        )}
      </Box>
    </MotionBox>
  );
};

const UsageLabel = ({ usage, isDark }) => (
  <Flex align="center" gap={{ base: 1, md: 3 }}>
    <Box w="9px" h="9px" border="1px solid #171714" borderRadius="full" bg="#c7ff3d" />
    <Text display={{ base: "none", sm: "block" }} fontSize="sm" fontWeight="900" color={isDark ? "#f2f0e8" : "#171714"}>Output</Text>
    <Text
      ml={1}
      px={2}
      py="3px"
      border="1px solid"
      borderColor={isDark ? "#f2f0e8" : "#171714"}
      borderRadius="999px"
      fontFamily="monospace"
      fontSize="10px"
      color={isDark ? "#f2f0e8" : "#171714"}
    >
      {usage.remaining}/{usage.limit} runs left
    </Text>
  </Flex>
);

export default Output;
