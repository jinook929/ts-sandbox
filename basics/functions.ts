function add(a: number, b: number): string {
  // return a + b; // error b/c it's not string
  return (a + b).toString();
}

function log(text: string): void {
  console.log(text);
}

function logAndThrow(errMsg: string): never {
  console.log(errMsg);
  throw new Error(errMsg);
}
// const logged = logAndThrow("Error!"); // no properties

const logMsg = (msg: string): void => {
  console.log(msg);
};
function performJob(cb: (m: string) => void): void {
  cb("Job done!");
}
performJob(logMsg);

type Person = {
  name: string;
  age: number;
  greet: () => string;
  sayName: () => string;
};

const person1: Person = {
  name: "Jinook",
  age: 15,
  greet() {
    console.log(`This is ${this.name}`);
    return `Hello!`;
  },
  sayName: () => `My name is ${person1.name}`,
};
console.log(person1.greet());
console.log(person1.sayName());
