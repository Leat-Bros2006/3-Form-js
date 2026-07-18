const btnRegister = document.getElementById("btnRegister");
const tBody = document.getElementById("t_body");
const error = document.getElementById("error")

const studentId = document.getElementById("studentId");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const gender = document.getElementById("gender");
const course = document.getElementById("course");

let students = [];

btnRegister.addEventListener("click", function () {

    error.innerHTML = ""

    if (
        studentId.value === "" ||
        fullname.value === "" ||
        email.value === "" ||
        password.value === "" ||
        gender.value === "" ||
        course.value === ""
    ) {
        error.innerHTML = `<p>Please Input Field</p>`
        return;
    }

    const student = {
        id: studentId.value,
        fullname: fullname.value,
        email: email.value,
        password: password.value,
        gender: gender.value,
        course: course.value
    };

    students.push(student);

    displayStudents();

});

function displayStudents() {

    let result = students.map((student) => {

        return `
            <tr>
                <td>${student.id}</td>
                <td>${student.fullname}</td>
                <td>${student.email}</td>
                <td>${student.gender}</td>
                <td>${student.course}</td>
            </tr>
        `;

    }).join("");

    tBody.innerHTML = result;

}