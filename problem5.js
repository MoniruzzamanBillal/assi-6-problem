const people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
  { name: "Diana", age: 28 },
];

function updateAgeByName(people, name, newAge) {
  const person = people.find((p) => p.name === name);
  if (person) {
    person.age = newAge;
  }
  return people;
}

const res = updateAgeByName(people, "Bob", 35);

console.log(res);
