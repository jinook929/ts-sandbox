// const inputEl = document.getElementById("name") as HTMLInputElement | null;
// console.log("Test:", inputEl?.value);

// any vs unknown
function process0(val: any) {
  val.log();
}
function process(val: unknown) {
  if (
    typeof val === "object" &&
    !!val &&
    "log" in val &&
    typeof val.log === "function"
  ) {
    val.log();
  }
}

// optional
function generateError(msg?: string) {
  throw new Error(msg);
}
generateError();
generateError("Error!");
type User1 = {
  name: string;
  age: number;
  role?: "admin" | "guest";
};

// || vs ??
let input1 = null;
let input2 = "";
const didProvideInput1 = input1 || false; // false
const didProvideInput2 = input2 || false; // false
const didProvideInput3 = input1 ?? false; // false
const didProvideInput4 = input2 ?? false; // "" (not false, empty string)
console.log(didProvideInput1, didProvideInput2, didProvideInput3, didProvideInput4)