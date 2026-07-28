const btnRegister = document.getElementById("btnRegister");
const tBody = document.getElementById("t_body");
const error = document.getElementById("error")

const studentId = document.getElementById("studentId");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const gender = document.getElementById("gender");
const course = document.getElementById("course");

// empty variable
let students = [];
let updateId = null

// // ========= Btn Register =========
btnRegister.addEventListener("click", function () {

    error.innerHTML = ""

    if (
        studentId.value === "" ||
        fullname.value === "" ||
        email.value === "" ||
        gender.value === "" ||
        course.value === ""
    ) {
        error.innerHTML = `<small>Please Input Field</small>`
        return;
    }

    const student = {
        id: studentId.value,
        fullname: fullname.value,
        email: email.value,
        gender: gender.value,
        course: course.value
    };


    if (updateId === null) {
        students.push(student);
    } else {
        students = students.map((item) => {
            if (item.id === updateId) {
                return student
            }

            return item

        })

        updateId = null

    }

    // Display Data
    displayStudents();

    // Clear input
    studentId.value = ""
    fullname.value = ""
    email.value = ""
    gender.value = ""
    course.value = ""

});

// ========= Display Student =========
function displayStudents() {
    let result = students.map((student) => {
        return `
            <tr>
                <td>${student.id}</td>
                <td>${student.fullname}</td>
                <td>${student.email}</td>
                <td>${student.gender}</td>
                <td>${student.course}</td>
                <td class="active">
                    <button onclick="deleteStudent('${student.id}')" class="delete">Delete</button>
                    <button onclick="editStudent('${student.id}')">Edit</button>
                </td>
            </tr>
        `;

    }).join("");

    tBody.innerHTML = result;

}

// ========= Delete Student =========
function deleteStudent(deleteById) {
    students = students.filter((item) => item.id !== deleteById)

    displayStudents()
}


// ========= Edit Student =========
function editStudent(editById) {
    let student = students.find(item => item.id == editById)

    studentId.value = student.id
    fullname.value = student.fullname
    email.value = student.email
    gender.value = student.gender
    course.value = student.course

    console.log({
        id: studentId.value,
        name: fullname.value,
        email: email.value,
        gender: gender.value,
        course: course.value
    })

    updateId = editById

    console.log(updateId)
}