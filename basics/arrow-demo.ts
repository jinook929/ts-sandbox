const person = {
  name: "Jinook",

  // ❌ this 로는 안 됨 — 화살표의 this는 바깥(모듈) 스코프
  // viaThis: () => `via this: ${this.name}`,  // 에러

  // ✅ 방법 1: 변수 이름으로 직접 참조 (호출 시점엔 person이 이미 할당됨)
  viaVar: () => `via var: ${person.name}`,

  // ✅ 방법 2: 메서드 축약형 — this 가 person 을 가리킴
  viaMethod() {
    return `via method: ${this.name}`
  },
}

console.log(person.viaVar())
console.log(person.viaMethod())
