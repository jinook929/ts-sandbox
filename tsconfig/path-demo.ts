import fs from "node:fs";
import path from "node:path";

console.log("실행 위치(cwd):", process.cwd());
console.log('"./test.txt"      →', path.resolve("./test.txt"));
console.log("URL 방식          →", new URL("./test.txt", import.meta.url).pathname);
console.log("---");

const targets: Array<string | URL> = [
  "./test.txt",
  new URL("./test.txt", import.meta.url),
];

for (const p of targets) {
  try {
    const text = fs.readFileSync(p, "utf-8").trim();
    console.log("OK   :", `"${text}"`, "←", String(p));
  } catch (err) {
    console.log("FAIL :", (err as NodeJS.ErrnoException).code, "←", String(p));
  }
}