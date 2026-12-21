// Run with node --import ./tests/ts-loader.mjs tests/benchmark-search.mjs
import { GET } from "../src/app/search-index.json/route.ts";
import { runIntelligentSearch } from "../src/lib/search.ts";

const index = await (await GET()).json();
const mixed = [
  "justification",
  "baptism",
  "augustine",
  "trinity",
  "grace",
  "justificaton",
  "faith alone",
  "Rom 3:28",
  '"faith alone"',
  "eucharist",
  "predestination",
];
const typing = Array.from("justification", (_, i) =>
  "justification".slice(0, i + 1),
);

function measure(queries, repeats) {
  const start = performance.now();
  for (let i = 0; i < repeats; i++) {
    for (const query of queries) runIntelligentSearch(index, query);
  }
  return (performance.now() - start) / (queries.length * repeats);
}

console.log("First search (grace)", measure(["grace"], 1).toFixed(3), "ms");
measure(mixed, 5);
for (const [name, queries] of [
  ["Mixed", mixed],
  ["Typing justification", typing],
  ["Typo", ["justificaton"]],
]) {
  const samples = Array.from({ length: 7 }, () =>
    measure(queries, Math.ceil(40 / queries.length)),
  );
  samples.sort((a, b) => a - b);
  console.log(name, samples[3].toFixed(3), "ms/query (median batch)");
}
