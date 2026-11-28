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

const LanguageSelector = ({ language, onSelect }) => {
  const [shortName, accent] = languageMeta[language];

  return (
    <Menu isLazy placement="bottom-start">
      <MenuButton
        as={Button}
        h="38px"
        px={2}
        border="1px solid rgba(255,255,255,.08)"
        borderRadius="12px"
        bg="#191921"
        _hover={{ bg: "#20202a", borderColor: "rgba(167,139,250,.45)" }}
        _active={{ bg: "#20202a" }}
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
          <Text as="span" fontSize="sm" textTransform="capitalize" color="#eeedf5">{language}</Text>
          <Text as="span" color="#686779" fontSize="xs">⌄</Text>
        </Box>
      </MenuButton>

      <MenuList
        maxH="430px"
        overflowY="auto"
        minW="260px"
        p={2}
        border="1px solid rgba(255,255,255,.09)"
        borderRadius="16px"
        bg="#17171f"
        boxShadow="0 20px 60px rgba(0,0,0,.45)"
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
              bg={active ? "rgba(139,92,246,.14)" : "transparent"}
              color={active ? "#ddd6fe" : "#d3d2dd"}
              _hover={{ bg: "rgba(255,255,255,.06)", color: "white" }}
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
