type Grade = "A"|"B"|"C"|"D"|"F";

interface Student{
    name:string;
    age:number;
    grade:Grade;
}
function displayStudentInfo(student: Student){
    const greetingS = document.getElementById("greeting")!;
    greetingS.innerHTML += `Student: ${student.name}, Age: ${student.age}, Grade: ${student.grade}<br> <br>`;
}


const musiki : Student= {
    name : "Musiki",
    age: 21,
    grade: "A"
}

const Wamashudu : Student= {
    name : "Wamashudu",
    age: 20,
    grade: "B"
}

displayStudentInfo(musiki);
displayStudentInfo(Wamashudu);