const person = {
  firstName: "Олена",
  lastName: "Коваленко",
  age: 22
};

person.email = "olena.kovalenko@example.com";
delete person.age;

console.log(person);
