function checkAllPassed(marks) {
  return marks.every(mark => mark >= 50);
}

let studentsMarks = [10, 60, 30, 70];

console.log(checkAllPassed(studentsMarks));