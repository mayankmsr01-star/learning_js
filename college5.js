const students = [
  { name: "Rahul", marks: 35 },
  { name: "Aman", marks: 60 },
  { name: "Priya", marks: 75 },
  { name: "Riya", marks: 20 },
  { name: "Karan", marks: 45 }
];

const passedStudents = students.filter(student => student.marks >= 40);

console.log(passedStudents);