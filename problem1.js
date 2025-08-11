const people = [
  { name: "Alice", age: 25, gender: "female" },
  { name: "Bob", age: 30, gender: "male" },
  { name: "Charlie", age: 35, gender: "male" },
  { name: "Diana", age: 28, gender: "female" },
  { name: "Eve", age: 22, gender: "female" },
];

const filterPerson = people.filter((person) => person?.gender !== "female");
const names = filterPerson.map((person) => person.name);

console.log(names);
