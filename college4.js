function greetUser(name, greeting = "Hello") {
  return `${greeting}, ${name}!`;
}
console.log(greetUser("Mayank")); 
console.log(greetUser("Mayank", "Good Morning"));