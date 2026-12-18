const users = [
  { name: "Марія", email: "maria@example.com", age: 16 },
  { name: "Таня", email: "tanya@example.com", age: 19 },
  { name: "Настя", email: "nastya@example.com", age: 17 }
];

for (const { name, email, age } of users) {
  console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}
// LR12 task5
