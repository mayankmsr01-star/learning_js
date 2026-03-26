const students = [
  { name: "Aman", marks: 85, subject: "Math" },
  { name: "Riya", marks: 32, subject: "Science" },
  { name: "Kabir", marks: 76, subject: "Math" },
  { name: "Priya", marks: 91, subject: "English" },
  { name: "Rahul", marks: 45, subject: "Science" },
  { name: "Neha", marks: 28, subject: "Math" },
  { name: "Arjun", marks: 67, subject: "English" },
  { name: "Simran", marks: 54, subject: "Science" },
  { name: "Karan", marks: 39, subject: "Math" },
  { name: "Anita", marks: 73, subject: "English" }
];

const passed = students.filter(s => s.marks >= 40);

const failed = students.filter(s => s.marks < 40);

const average =
  students.reduce((sum, s) => sum + s.marks, 0) / students.length;

const topper = students.reduce((max, s) =>
  s.marks > max.marks ? s : max
);

const grouped = students.reduce((acc, s) => {
  acc[s.subject] = acc[s.subject] || [];
  acc[s.subject].push(s);
  return acc;
}, {});

console.log("Passed Students:", passed);
console.log("Failed Students:", failed);
console.log("Average Marks:", average);
console.log("Topper:", topper);
console.log("Grouped by Subject:", grouped);