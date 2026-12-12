let studentName = prompt("Enter student's name:");
let marks = Number(prompt("Enter marks (0 - 100):"));

alert("Hello " + studentName + "! Welcome to the result checker.");

if (marks > 100 || marks < 0 || Number.isNaN(marks)) {
    alert("Please enter valid marks from 0 to 100.");
} else if (marks >= 85) {
    alert(studentName + ", your score is " + marks + ". Grade: A");
} else if (marks >= 70) {
    alert(studentName + ", your score is " + marks + ". Grade: B");
} else if (marks >= 50) {
    alert(studentName + ", your score is " + marks + ". Grade: C");
} else {
    alert(studentName + ", your score is " + marks + ". Result: Fail");
}
