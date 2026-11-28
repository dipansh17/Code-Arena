import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import CodeEditor from "./components/CodeEditor";

function App() {
  return (
    <Box minH="100vh" bg="#f2f0e8" color="#171714">
      <Container maxW="1500px" px={{ base: 3, md: 6 }} py={{ base: 3, md: 5 }}>
        <Flex
          h="64px"
          mb={4}
          px={{ base: 3, md: 5 }}
          align="center"
          justify="space-between"
          border="1.5px solid #171714"
          borderRadius="12px"
          bg="#fbfaf4"
          boxShadow="4px 4px 0 #171714"
        >
          <Flex align="center" gap={3}>
            <Box
              w="34px"
              h="34px"
              display="grid"
              placeItems="center"
              border="1.5px solid #171714"
              borderRadius="8px"
              bg="#c7ff3d"
              fontFamily="monospace"
              fontWeight="900"
            >
              C
            </Box>
            <Heading size="sm" letterSpacing="-0.03em">CODE / ARENA</Heading>
          </Flex>

          <Flex align="center" gap={2} fontSize="xs" fontWeight="800" textTransform="uppercase">
            <Box w="9px" h="9px" borderRadius="full" bg="#171714" />
            Live workspace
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

        <CodeEditor />
      </Container>
    </Box>
  );
}

export default App;
