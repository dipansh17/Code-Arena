export const LANGUAGE_VERSIONS = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.11.2",
  java: "17.0.6",
  csharp: "6.6.0",
  php: "8.3.11",
  c: "14.1.0",
  cpp: "14.1.0",
  go: "1.23.5",
  rust: "1.85.0",
  ruby: "2.7.0",
  kotlin: "2.1.10",
  bash: "5.0.0",
  swift: "5.2.3",
  scala: "3.4.2",
  dart: "2.19.2",
  sql: "SQLite 3.27",
  r: "4.4.1",
  clojure: "1.10.1",
  haskell: "8.8.1",
  fsharp: "3.1.202",
};

export const LANGUAGE_CATEGORIES = [
  "All",
  "Web & Scripting",
  "Systems",
  "JVM & .NET",
  "Data & Functional",
];

export const LANGUAGE_CATALOG = {
  javascript: {
    name: "JavaScript",
    short: "JS",
    version: "18.15.0",
    runtime: "Node.js",
    file: "main.js",
    monaco: "javascript",
    category: "Web & Scripting",
  },
  typescript: {
    name: "TypeScript",
    short: "TS",
    version: "5.0.3",
    runtime: "tsc + Node",
    file: "main.ts",
    monaco: "typescript",
    category: "Web & Scripting",
  },
  python: {
    name: "Python",
    short: "PY",
    version: "3.11.2",
    runtime: "CPython",
    file: "main.py",
    monaco: "python",
    category: "Web & Scripting",
  },
  go: {
    name: "Go",
    short: "GO",
    version: "1.23.5",
    runtime: "gc",
    file: "main.go",
    monaco: "go",
    category: "Systems",
  },
  rust: {
    name: "Rust",
    short: "RS",
    version: "1.85.0",
    runtime: "rustc",
    file: "main.rs",
    monaco: "rust",
    category: "Systems",
  },
  cpp: {
    name: "C++",
    short: "C++",
    version: "14.1.0",
    runtime: "G++",
    file: "main.cpp",
    monaco: "cpp",
    category: "Systems",
  },
  c: {
    name: "C",
    short: "C",
    version: "14.1.0",
    runtime: "GCC",
    file: "main.c",
    monaco: "c",
    category: "Systems",
  },
  java: {
    name: "Java",
    short: "JV",
    version: "17.0.6",
    runtime: "OpenJDK",
    file: "Main.java",
    monaco: "java",
    category: "JVM & .NET",
  },
  kotlin: {
    name: "Kotlin",
    short: "KT",
    version: "2.1.10",
    runtime: "kotlinc",
    file: "Main.kt",
    monaco: "kotlin",
    category: "JVM & .NET",
  },
  csharp: {
    name: "C#",
    short: "C#",
    version: "6.6.0",
    runtime: "Mono",
    file: "Program.cs",
    monaco: "csharp",
    category: "JVM & .NET",
  },
  scala: {
    name: "Scala",
    short: "SC",
    version: "3.4.2",
    runtime: "Scala 3",
    file: "Main.scala",
    monaco: "scala",
    category: "JVM & .NET",
  },
  fsharp: {
    name: "F#",
    short: "F#",
    version: "3.1.202",
    runtime: "Mono F#",
    file: "Program.fs",
    monaco: "fsharp",
    category: "JVM & .NET",
  },
  php: {
    name: "PHP",
    short: "PHP",
    version: "8.3.11",
    runtime: "PHP CLI",
    file: "main.php",
    monaco: "php",
    category: "Web & Scripting",
  },
  ruby: {
    name: "Ruby",
    short: "RB",
    version: "2.7.0",
    runtime: "MRI",
    file: "main.rb",
    monaco: "ruby",
    category: "Web & Scripting",
  },
  bash: {
    name: "Bash",
    short: "SH",
    version: "5.0.0",
    runtime: "GNU Bash",
    file: "script.sh",
    monaco: "shell",
    category: "Web & Scripting",
  },
  swift: {
    name: "Swift",
    short: "SW",
    version: "5.2.3",
    runtime: "swiftc",
    file: "main.swift",
    monaco: "swift",
    category: "Systems",
  },
  dart: {
    name: "Dart",
    short: "DT",
    version: "2.19.2",
    runtime: "Dart VM",
    file: "main.dart",
    monaco: "dart",
    category: "Web & Scripting",
  },
  sql: {
    name: "SQL",
    short: "SQL",
    version: "3.27.2",
    runtime: "SQLite",
    file: "query.sql",
    monaco: "sql",
    category: "Data & Functional",
  },
  r: {
    name: "R",
    short: "R",
    version: "4.4.1",
    runtime: "Rscript",
    file: "analysis.r",
    monaco: "r",
    category: "Data & Functional",
  },
  clojure: {
    name: "Clojure",
    short: "CLJ",
    version: "1.10.1",
    runtime: "Clojure",
    file: "core.clj",
    monaco: "clojure",
    category: "Data & Functional",
  },
  haskell: {
    name: "Haskell",
    short: "HS",
    version: "8.8.1",
    runtime: "GHC",
    file: "Main.hs",
    monaco: "haskell",
    category: "Data & Functional",
  },
};

export const CODE_SNIPPETS = {
  javascript: `// Two Sum — O(n) hash map lookup
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}

const nums = [2, 7, 11, 15];
const target = 9;
console.log(\`Input: [\${nums.join(", ")}], target=\${target}\`);
console.log("Indices:", JSON.stringify(twoSum(nums, target)));
`,

  typescript: `type Interval = [number, number];

function mergeIntervals(intervals: Interval[]): Interval[] {
  if (intervals.length === 0) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: Interval[] = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}

const sample: Interval[] = [[1, 3], [2, 6], [8, 10], [15, 18]];
console.log("Merged:", JSON.stringify(mergeIntervals(sample)));
`,

  python: `from collections import Counter

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    return [val for val, _ in counts.most_common(k)]

data = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4]
print(f"Dataset: {data}")
print(f"Top 2 frequent: {top_k_frequent(data, 2)}")
`,

  java: `import java.util.Arrays;

public class Main {
    static int binarySearch(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {3, 8, 14, 21, 34, 55};
        int target = 21;
        System.out.println("Array: " + Arrays.toString(nums));
        System.out.println("Target " + target + " index: " + binarySearch(nums, target));
    }
}
`,

  csharp: `using System;
using System.Collections.Generic;

class Program {
    static int[] TwoSum(int[] nums, int target) {
        var seen = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++) {
            int diff = target - nums[i];
            if (seen.ContainsKey(diff)) {
                return new int[] { seen[diff], i };
            }
            seen[nums[i]] = i;
        }
        return new int[0];
    }

    static void Main() {
        int[] result = TwoSum(new int[] { 2, 7, 11, 15 }, 9);
        Console.WriteLine("Indices: [" + string.Join(", ", result) + "]");
    }
}
`,

  php: `<?php

function groupByLength(array $words): array {
    $groups = [];
    foreach ($words as $word) {
        $groups[strlen($word)][] = $word;
    }
    ksort($groups);
    return $groups;
}

$words = ["rust", "go", "python", "c", "swift", "java"];
foreach (groupByLength($words) as $len => $list) {
    echo "len=$len: " . implode(", ", $list) . PHP_EOL;
}
`,

  c: `#include <stdio.h>

int gcd(int a, int b) {
    while (b != 0) {
        int tmp = a % b;
        a = b;
        b = tmp;
    }
    return a;
}

int main(void) {
    int pairs[3][2] = {{48, 18}, {1071, 462}, {81, 27}};
    for (int i = 0; i < 3; i++) {
        int a = pairs[i][0], b = pairs[i][1];
        printf("gcd(%d, %d) = %d\\n", a, b, gcd(a, b));
    }
    return 0;
}
`,

  cpp: `#include <iostream>
#include <unordered_map>
#include <vector>

std::pair<int, int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int need = target - nums[i];
        auto it = seen.find(need);
        if (it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {-1, -1};
}

int main() {
    std::vector<int> nums = {3, 2, 4, 8};
    auto res = twoSum(nums, 6);
    std::cout << "Indices: [" << res.first << ", " << res.second << "]" << std::endl;
    return 0;
}
`,

  go: `package main

import (
	"fmt"
	"sort"
)

func main() {
	latenciesMs := []int{42, 19, 88, 23, 31, 64, 27}
	sort.Ints(latenciesMs)

	p50 := latenciesMs[len(latenciesMs)/2]
	p95 := latenciesMs[(len(latenciesMs)*95)/100]

	fmt.Printf("Sorted (ms): %v\n", latenciesMs)
	fmt.Printf("p50=%dms  p95=%dms\n", p50, p95)
}
`,

  rust: `fn main() {
    let values = [4, 7, 12, 19, 24, 31, 40];
    let even_squares_sum: i32 = values
        .iter()
        .copied()
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .sum();

    println!("Values: {:?}", values);
    println!("Sum of even squares: {}", even_squares_sum);
}
`,

  ruby: `def word_frequency(text)
  text.downcase.scan(/[a-z]+/).each_with_object(Hash.new(0)) do |word, counts|
    counts[word] += 1
  end
end

sample = "Code fast, test early, ship clean code."
word_frequency(sample).sort_by { |_, count| -count }.each do |word, count|
  puts format("%-8s %d", word, count)
end
`,

  kotlin: `fun main() {
    val scores = listOf(88, 94, 72, 91, 85, 99)
    val average = scores.average()
    val honors = scores.filter { it >= 90 }

    println("Scores: $scores")
    println("Average: \${"%.2f".format(average)}")
    println("Honors (>=90): $honors")
}
`,

  bash: `#!/usr/bin/env bash
set -euo pipefail

runtimes=("node" "python3" "rustc" "go" "gcc")
printf "Inspecting %d toolchain targets:\\n" "\${#runtimes[@]}"
for idx in "\${!runtimes[@]}"; do
  printf "  [%d] %s\\n" "$((idx + 1))" "\${runtimes[$idx]}"
done
`,

  swift: `let numbers = [5, 12, 8, 21, 3, 17]
let sorted = numbers.sorted()
let total = sorted.reduce(0, +)

print("Sorted:", sorted)
print("Total:", total)
`,

  scala: `@main def main(): Unit =
  val nums = List(1, 2, 3, 4, 5, 6, 7, 8)
  val squares = nums.filter(_ % 2 == 0).map(n => n * n)
  println(s"Even squares: \${squares.mkString(", ")}")
  println(s"Sum: \${squares.sum}")
`,

  dart: `void main() {
  final tasks = ['lex', 'parse', 'compile', 'run'];
  final indexed = tasks.asMap().entries.map((e) => '\${e.key + 1}. \${e.value}');
  for (final step in indexed) {
    print(step);
  }
}
`,

  sql: `WITH benchmarks(lang, ms, memory_mb) AS (
  VALUES
    ('Rust', 12, 4.2),
    ('Go', 18, 9.5),
    ('Python', 64, 18.1),
    ('Node.js', 31, 32.0)
)
SELECT
  lang,
  ms,
  memory_mb,
  ROUND(1000.0 / ms, 1) AS ops_per_sec
FROM benchmarks
ORDER BY ms ASC;
`,

  r: `latencies <- c(14.2, 18.7, 12.9, 25.4, 16.1, 19.0)
cat("Samples:", length(latencies), "\\n")
cat(sprintf("Mean: %.2f ms\\n", mean(latencies)))
cat(sprintf("Median: %.2f ms\\n", median(latencies)))
cat(sprintf("StdDev: %.2f ms\\n", sd(latencies)))
`,

  clojure: `(def events
  [{:service "auth" :ms 18}
   {:service "runner" :ms 42}
   {:service "auth" :ms 24}
   {:service "gateway" :ms 11}])

(let [total (->> events (map :ms) (reduce +))]
  (println "Services:" (frequencies (map :service events)))
  (println "Total latency (ms):" total))
`,

  haskell: `fibs :: [Integer]
fibs = 0 : 1 : zipWith (+) fibs (tail fibs)

main :: IO ()
main = do
  let firstTen = take 10 fibs
  putStrLn ("Fibonacci (10): " ++ show firstTen)
  putStrLn ("Sum: " ++ show (sum firstTen))
`,

  fsharp: `let values = [1 .. 10]
let evenSquares =
    values
    |> List.filter (fun x -> x % 2 = 0)
    |> List.map (fun x -> x * x)

printfn "Even squares: %A" evenSquares
printfn "Sum: %d" (List.sum evenSquares)
`,
};

export const WORKBENCH_DRILLS = [
  {
    id: "starter",
    label: "Default Starter",
    description: "Idiomatic runtime sample",
  },
  {
    id: "two-sum",
    label: "Two Sum",
    description: "Find indices summing to target",
    snippets: {
      javascript: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(JSON.stringify(twoSum([3, 2, 4], 6)));\n`,
      typescript: `function twoSum(nums: number[], target: number): [number, number] | [] {\n  const seen = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need)!, i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(JSON.stringify(twoSum([3, 2, 4], 6)));\n`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:\n    seen: dict[int, int] = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n    return []\n\nprint(two_sum([3, 2, 4], 6))\n`,
      go: `package main\n\nimport "fmt"\n\nfunc twoSum(nums []int, target int) []int {\n\tseen := make(map[int]int)\n\tfor i, n := range nums {\n\t\tif j, ok := seen[target-n]; ok {\n\t\t\treturn []int{j, i}\n\t\t}\n\t\tseen[n] = i\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tfmt.Println(twoSum([]int{3, 2, 4}, 6))\n}\n`,
      rust: `use std::collections::HashMap;\n\nfn two_sum(nums: &[i32], target: i32) -> Option<(usize, usize)> {\n    let mut seen = HashMap::new();\n    for (i, &n) in nums.iter().enumerate() {\n        if let Some(&j) = seen.get(&(target - n)) {\n            return Some((j, i));\n        }\n        seen.insert(n, i);\n    }\n    None\n}\n\nfn main() {\n    println!("{:?}", two_sum(&[3, 2, 4], 6));\n}\n`,
      cpp: `#include <iostream>\n#include <unordered_map>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {3, 2, 4};\n    int target = 6;\n    std::unordered_map<int, int> seen;\n    for (int i = 0; i < (int)nums.size(); ++i) {\n        if (seen.count(target - nums[i])) {\n            std::cout << "[" << seen[target - nums[i]] << ", " << i << "]\\n";\n            return 0;\n        }\n        seen[nums[i]] = i;\n    }\n    return 0;\n}\n`,
      java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {3, 2, 4};\n        int target = 6;\n        Map<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int need = target - nums[i];\n            if (seen.containsKey(need)) {\n                System.out.println("[" + seen.get(need) + ", " + i + "]");\n                return;\n            }\n            seen.put(nums[i], i);\n        }\n    }\n}\n`,
    },
  },
  {
    id: "valid-parens",
    label: "Valid Brackets",
    description: "Stack-based delimiter check",
    snippets: {
      javascript: `function isValid(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const stack = [];\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}\n\nfor (const expr of ["({[]})", "([)]", "{[]}"]) {\n  console.log(expr, "->", isValid(expr));\n}\n`,
      python: `def is_valid(s: str) -> bool:\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack\n\nfor expr in ["({[]})", "([)]", "{[]}"]:\n    print(f"{expr} -> {is_valid(expr)}")\n`,
      go: `package main\n\nimport "fmt"\n\nfunc isValid(s string) bool {\n\tpairs := map[rune]rune{')': '(', ']': '[', '}': '{'}\n\tvar stack []rune\n\tfor _, ch := range s {\n\t\tif open, ok := pairs[ch]; ok {\n\t\t\tif len(stack) == 0 || stack[len(stack)-1] != open {\n\t\t\t\treturn false\n\t\t\t}\n\t\t\tstack = stack[:len(stack)-1]\n\t\t} else {\n\t\t\tstack = append(stack, ch)\n\t\t}\n\t}\n\treturn len(stack) == 0\n}\n\nfunc main() {\n\tfor _, expr := range []string{"({[]})", "([)]", "{[]}"} {\n\t\tfmt.Printf("%s -> %v\\n", expr, isValid(expr))\n\t}\n}\n`,
      rust: `fn is_valid(s: &str) -> bool {\n    let mut stack = Vec::new();\n    for ch in s.chars() {\n        match ch {\n            '(' | '[' | '{' => stack.push(ch),\n            ')' if stack.pop() != Some('(') => return false,\n            ']' if stack.pop() != Some('[') => return false,\n            '}' if stack.pop() != Some('{') => return false,\n            _ => {}\n        }\n    }\n    stack.is_empty()\n}\n\nfn main() {\n    for expr in ["({[]})", "([)]", "{[]}"] {\n        println!("{} -> {}", expr, is_valid(expr));\n    }\n}\n`,
    },
  },
  {
    id: "binary-search",
    label: "Binary Search",
    description: "Logarithmic sorted lookup",
    snippets: {
      javascript: `function search(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\n\nconsole.log("index:", search([-4, 0, 3, 9, 14, 22], 9));\n`,
      python: `def binary_search(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint("index:", binary_search([-4, 0, 3, 9, 14, 22], 9))\n`,
      go: `package main\n\nimport "fmt"\n\nfunc binarySearch(nums []int, target int) int {\n\tlo, hi := 0, len(nums)-1\n\tfor lo <= hi {\n\t\tmid := lo + (hi-lo)/2\n\t\tif nums[mid] == target {\n\t\t\treturn mid\n\t\t}\n\t\tif nums[mid] < target {\n\t\t\tlo = mid + 1\n\t\t} else {\n\t\t\thi = mid - 1\n\t\t}\n\t}\n\treturn -1\n}\n\nfunc main() {\n\tfmt.Println("index:", binarySearch([]int{-4, 0, 3, 9, 14, 22}, 9))\n}\n`,
      rust: `fn binary_search(nums: &[i32], target: i32) -> Option<usize> {\n    let (mut lo, mut hi) = (0isize, nums.len() as isize - 1);\n    while lo <= hi {\n        let mid = lo + (hi - lo) / 2;\n        match nums[mid as usize].cmp(&target) {\n            std::cmp::Ordering::Equal => return Some(mid as usize),\n            std::cmp::Ordering::Less => lo = mid + 1,\n            std::cmp::Ordering::Greater => hi = mid - 1,\n        }\n    }\n    None\n}\n\nfn main() {\n    println!("index: {:?}", binary_search(&[-4, 0, 3, 9, 14, 22], 9));\n}\n`,
    },
  },
];
