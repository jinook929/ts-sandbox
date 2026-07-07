// 1) 줄바꿈 구분 — 구분자 없음 (OK)
type A = {
  name: string
  age: number
}

// 2) 세미콜론 구분 (OK, 관례)
type B = { name: string; age: number }

// 3) 콤마 구분 (OK)
type C = { name: string, age: number }

const a: A = { name: "x", age: 1 }
const b: B = { name: "y", age: 2 }
const c: C = { name: "z", age: 3 }
console.log(a, b, c)
