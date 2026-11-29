import { useEffect, useState } from "react";
import { Box, Button, Container, Flex, Heading, Text, useColorMode } from "@chakra-ui/react";
import CodeEditor from "./components/CodeEditor";
import { subscribeToPresence } from "./api";

function App() {
  const { colorMode, toggleColorMode } = useColorMode();
  const [onlineUsers, setOnlineUsers] = useState(0);

  useEffect(() => subscribeToPresence(setOnlineUsers), []);

  const isDark = colorMode === "dark";
  const ink = isDark ? "#f2f0e8" : "#171714";
  const canvas = isDark ? "#111116" : "#f2f0e8";
  const panel = isDark ? "#1c1c24" : "#fbfaf4";

  return (
    <Box minH="100vh" bg={canvas} color={ink} transition="background 180ms ease, color 180ms ease">
      <Container maxW="1500px" px={{ base: 3, md: 6 }} py={{ base: 3, md: 5 }}>
        <Flex
          h="64px"
          mb={4}
          px={{ base: 3, md: 5 }}
          align="center"
          justify="space-between"
          border="1.5px solid"
          borderColor={ink}
          borderRadius="12px"
          bg={panel}
          boxShadow={`4px 4px 0 ${ink}`}
        >
          <Flex align="center" gap={3}>
            <Box
              w="34px"
              h="34px"
              display="grid"
              placeItems="center"
              border="1.5px solid"
              borderColor={ink}
              borderRadius="8px"
              bg="#c7ff3d"
              fontFamily="monospace"
              fontWeight="900"
            >
              C
            </Box>
            <Heading size="sm" letterSpacing="-0.03em">CODE / ARENA</Heading>
          </Flex>

          <Flex align="center" gap={2}>
            <Flex display={{ base: "none", sm: "flex" }} align="center" gap={2} fontSize="xs" fontWeight="800" textTransform="uppercase">
              <Box w="9px" h="9px" borderRadius="full" bg="#c7ff3d" />
              {onlineUsers} {onlineUsers === 1 ? "user" : "users"} online
            </Flex>
            <Button
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              size="sm"
              h="36px"
              minW="36px"
              px={isDark ? 2 : 3}
              border="1.5px solid"
              borderColor={ink}
              borderRadius="8px"
              bg={panel}
              color={ink}
              boxShadow={`2px 2px 0 ${ink}`}
              _hover={{ bg: "#c7ff3d", color: "#171714", transform: "translate(-1px,-1px)" }}
              onClick={toggleColorMode}
            >
              {isDark ? "☀" : "◐"}
            </Button>
          </Flex>
        </Flex>

        <Flex mb={4} align="baseline" justify="space-between" gap={4}>
          <Box>
            <Text fontFamily="monospace" fontSize="xs" color="#68685f" mb={1}>WORKBENCH — 001</Text>
            <Heading fontFamily="Arial, sans-serif" fontSize={{ base: "28px", md: "42px" }} letterSpacing="-0.06em">
              Write. Run. Fix.
            </Heading>
          </Box>
          <Text display={{ base: "none", md: "block" }} fontFamily="monospace" fontSize="xs" color="#68685f">
            21 languages / one buffer
          </Text>
        </Flex>

        <CodeEditor isDark={isDark} />
      </Container>
    </Box>
  );
}

export default App;
