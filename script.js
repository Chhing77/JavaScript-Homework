let students = [];
let editId = null;

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const studentName = document.getElementById("studentName");
const studentAge = document.getElementById("studentAge");
const studentGender = document.getElementById("studentGender");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const cancelBtn = document.getElementById("cancelBtn");

function displayStudents() {
    studentTable.innerHTML = "";

    if (students.length === 0) {
        studentTable.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    No students found
                </td>
            </tr>
        `;
        return;
    }

    students.forEach(student => {
        studentTable.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>
                <td>
                    <button class="edit"
                        onclick="editStudent(${student.id})">
                        Edit
                    </button>

                    <button class="delete"
                        onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const age = Number(studentAge.value);
    const gender = studentGender.value;

    if (!name || !Number.isInteger(age) || age < 1 || !gender) {
        alert("Please enter valid student information!");
        return;
    }

    if (editId === null) {

        const newStudent = {
            id: students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 1,
            name: name,
            age: age,
            gender: gender
        };

        students.push(newStudent);

        alert("Student Added Successfully!");

    } else {

        const index = students.findIndex(s => s.id === editId);

        if (index !== -1) {
            students[index].name = name;
            students[index].age = age;
            students[index].gender = gender;
        }

        alert("Student Updated Successfully!");
    }

    resetForm();
    displayStudents();
});

function editStudent(id) {
    const student = students.find(s => s.id === id);

    if (student) {
        editId = id;

        studentName.value = student.name;
        studentAge.value = student.age;
        studentGender.value = student.gender;

        formTitle.textContent = "Update Student";
        submitBtn.textContent = "Update Student";
        cancelBtn.hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);

        displayStudents();

        alert("Student Deleted Successfully!");
    }
}

function resetForm() {
    studentForm.reset();

    editId = null;

    formTitle.textContent = "Add Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

function cancelEdit() {
    resetForm();
}

displayStudents();
