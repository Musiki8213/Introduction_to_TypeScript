"use strict";
function displayStudentInfo(student) {
    const greetingS = document.getElementById("greeting");
    greetingS.innerHTML += `Student: ${student.name}, Age: ${student.age}, Grade: ${student.grade}<br> <br>`;
}
const musiki = {
    name: "Musiki",
    age: 21,
    grade: "A"
};
const Wamashudu = {
    name: "Wamashudu",
    age: 20,
    grade: "B"
};
displayStudentInfo(musiki);
displayStudentInfo(Wamashudu);
