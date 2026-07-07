let user: {
  name: string;
  age: number | string;
  hobbies: string[];
  role: {
    id: number;
    title: string;
  };
} = {
  name: "Jinook",
  age: 51,
  hobbies: ["Reading", "Watching Movies"],
  role: {
    id: 1,
    title: "Admin",
  },
};

type User = {
  name: string;
  age: number | string;
  hobbies: string[];
  role: {
    id: number;
    title: string;
  };
};

let user1: User = {
  name: "Jinook",
  age: 51,
  hobbies: ["Reading", "Watching Movies"],
  role: {
    id: 1,
    title: "Admin",
  },
};

let val: {} = "hello"; // not null or undefined

const someObj = {
  name: "Jinook",
  1: 123,
};

let data: Record<string, number | string>;
data = {
  entry1: 1,
  entry2: "2",
};
