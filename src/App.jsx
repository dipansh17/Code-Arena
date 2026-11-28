import { Box, Container, Flex, Heading, HStack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import CodeEditor from "./components/CodeEditor";

const MotionBox = motion(Box);

function App() {
  return (
    <Box
      minH="100vh"
      overflow="hidden"
      position="relative"
      bg="#09090f"
      color="white"
      _before={{
        content: '""',
        position: "absolute",
        width: "520px",
        height: "520px",
        borderRadius: "full",
        bg: "rgba(139,92,246,.12)",
        filter: "blur(40px)",
        top: "-280px",
        right: "-120px",
        pointerEvents: "none",
      }}
    >
      <Container maxW="1600px" px={{ base: 4, md: 8 }} py={{ base: 4, md: 6 }}>
        <Flex align="center" justify="space-between" mb={{ base: 4, md: 6 }}>
          <HStack spacing={3}>
            <Flex
              w="42px"
              h="42px"
              align="center"
              justify="center"
              borderRadius="14px"
              bg="linear-gradient(135deg,#7c3aed,#22d3ee)"
              boxShadow="0 12px 30px rgba(124,58,237,.28)"
            >
              <Text fontWeight="900" fontSize="lg">C</Text>
            </Flex>
            <Box>
              <Heading size="sm" letterSpacing="-0.02em">CodeArena</Heading>
              <Text fontSize="xs" color="#77768a">Build · Run · Repeat</Text>
            </Box>
          </HStack>

          <HStack
            px={3}
            py={2}
            border="1px solid rgba(255,255,255,.08)"
            borderRadius="full"
            bg="rgba(255,255,255,.035)"
          >
            <Box w="8px" h="8px" borderRadius="full" bg="#34d399" boxShadow="0 0 12px #34d399" />
            <Text fontSize="xs" color="#aaaabd">Runner online</Text>
          </HStack>
        </Flex>

        <Flex
          align="flex-end"
          justify="space-between"
          mb={{ base: 4, md: 5 }}
          gap={6}
          display={{ base: "none", lg: "flex" }}
        >
          <Box>
            <Text
              mb={2}
              fontSize="xs"
              fontWeight="800"
              letterSpacing=".18em"
              textTransform="uppercase"
              color="#a78bfa"
            >
              Playground  /  001
            </Text>
            <Heading size="lg" letterSpacing="-0.04em">
              What are we building today?
            </Heading>
          </Box>

          <MotionBox
            position="relative"
            w="180px"
            h="62px"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <MotionBox
              position="absolute"
              right="0"
              top="4px"
              px="14px"
              py="8px"
              borderRadius="14px"
              bg="#191821"
              border="1px solid rgba(255,255,255,.08)"
              fontSize="xs"
              color="#c4c3d4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              console.log("vibe")
            </MotionBox>
            <MotionBox
              position="absolute"
              left="12px"
              bottom="0"
              w="42px"
              h="42px"
              borderRadius="14px"
              bg="linear-gradient(135deg,#22d3ee,#8b5cf6)"
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </MotionBox>
        </Flex>

        <CodeEditor />
      </Container>
    </Box>
  );
}

export default App;
