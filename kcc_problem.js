const students = [
  { name: "Rahul", marks: 65 },
  { name: "Aman", marks: 72 },
  { name: "Priya", marks: 85 },
  { name: "Riya", marks: 90 }
];

const topper = students.find(student => student.marks > 80);

console.log(topper);