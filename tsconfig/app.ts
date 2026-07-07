import fs from "node:fs";

const content = fs.readFileSync(new URL("./test.txt", import.meta.url), "utf-8");
console.log(content);

let userName: string;

userName = "Jinook";

console.log(userName);

function add(a: number, b: number): number {
  return a + b;
}
add(2, 3);

// let test = 123;

// function add2(a: number, b: number, c: number) {
function add3(a: number, b: number, c: number) {
  return a + b + c;
}
add3(1, 2, 3);
