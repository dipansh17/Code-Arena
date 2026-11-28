import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Text } from "@chakra-ui/react";
import { LANGUAGE_VERSIONS } from "../constants";

const languageMeta = {
  javascript: ["JS", "#f7df1e"], typescript: ["TS", "#3178c6"], python: ["PY", "#3776ab"],
  java: ["JV", "#ed8b00"], csharp: ["C#", "#9b4f96"], php: ["PHP", "#777bb4"],
  c: ["C", "#a8b9cc"], cpp: ["C++", "#659ad2"], go: ["GO", "#00add8"], rust: ["RS", "#dea584"],
  ruby: ["RB", "#cc342d"], kotlin: ["KT", "#7f52ff"], bash: ["SH", "#89e051"],
  swift: ["SW", "#f05138"], scala: ["SC", "#dc322f"], dart: ["DT", "#0175c2"],
  sql: ["SQL", "#e38c00"], r: ["R", "#276dc3"], clojure: ["CLJ", "#91dc47"],
  haskell: ["HS", "#5e5086"], fsharp: ["FS", "#378bba"],
};

const languages = Object.entries(LANGUAGE_VERSIONS);

const LanguageSelector = ({ language, onSelect, isDark }) => {
  const [shortName, accent] = languageMeta[language];

  return (
    <Menu isLazy placement="bottom-start">
      <MenuButton
        as={Button}
        h="38px"
        px={2}
        border="1.5px solid"
        borderColor={isDark ? "#f2f0e8" : "#171714"}
        borderRadius="8px"
        bg={isDark ? "#1c1c24" : "#fbfaf4"}
        _hover={{ bg: "#c7ff3d" }}
        _active={{ bg: "#c7ff3d" }}
      >
        <Box as="span" display="flex" alignItems="center" gap="9px">
          <Box
            as="span"
            w="26px"
            h="26px"
            display="grid"
            placeItems="center"
            borderRadius="8px"
            bg={`${accent}20`}
            color={accent}
            fontSize="9px"
            fontWeight="900"
          >
            {shortName}
          </Box>
          <Text as="span" fontSize={{ base: "12px", md: "sm" }} textTransform="capitalize" color={isDark ? "#f2f0e8" : "#171714"} fontWeight="800">{language}</Text>
          <Text as="span" color="#686779" fontSize="xs">⌄</Text>
        </Box>
      </MenuButton>

      <MenuList
        maxH="430px"
        overflowY="auto"
        minW="260px"
        p={2}
        border="1.5px solid"
        borderColor={isDark ? "#f2f0e8" : "#171714"}
        borderRadius="10px"
        bg={isDark ? "#1c1c24" : "#fbfaf4"}
        boxShadow={`5px 5px 0 ${isDark ? "#f2f0e8" : "#171714"}`}
      >
        {languages.map(([lang, version]) => {
          const [label, color] = languageMeta[lang];
          const active = lang === language;
          return (
            <MenuItem
              key={lang}
              h="46px"
              mb="2px"
              px={3}
              borderRadius="10px"
              bg={active ? (isDark ? "#384114" : "#e8ff9d") : "transparent"}
              color={isDark ? "#f2f0e8" : "#171714"}
              _hover={{ bg: "#c7ff3d", color: "#171714" }}
              onClick={() => onSelect(lang)}
            >
              <Box w="30px" h="30px" mr={3} display="grid" placeItems="center" borderRadius="9px" bg={`${color}18`} color={color} fontSize="9px" fontWeight="900">
                {label}
              </Box>
              <Text flex="1" textTransform="capitalize" fontWeight="700" fontSize="sm">{lang}</Text>
              <Text color="#696879" fontSize="xs">{version}</Text>
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
};

export default LanguageSelector;
