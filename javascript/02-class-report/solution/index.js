const students = [
  { name: "Ana", grades: [8, 7.5, 9] },
  { name: "Beto", grades: [5, 6, 4.5] },
  { name: "Caio", grades: [3, 4, 2] },
];

function average(grades) {
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return sum / grades.length;
}
function studentReport(student) {
    const average = average(student.grades);
    return `${student.name}: ${average.toFixed(2)}`;
}
//for que pega studentof students usando name
for (const student of students) {
    console.log(studentReport(student));
}