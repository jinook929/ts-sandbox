// enum
enum Role {
  Admin = 1,
  Editor,
  Guest,
}
let userRole: Role = 1;
console.log(userRole);
let userRole2: Role = Role.Guest;
console.log(userRole2);
userRole = Role.Editor;
console.log(userRole);

// literal types
type CustomRole = "admin" | "editor" | "guest" | "reader";
let myRole: CustomRole = "admin";

let possibleResult: [string, 1 | -1] = ["firstTry", -1];
possibleResult = ["secondTry", 1];

function printRole(role: CustomRole): CustomRole {
  console.log(`You are ${role}`);
  return role;
}
