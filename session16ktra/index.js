let tasks = [
    { id: 1, name: "Học JavaScript" },
    { id: 2, name: "Làm bài tập Todolist" },
    { id: 3, name: "Đi ngủ sớm" }
];

let nextId = 4;

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


function renderTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        li.textContent = tasks[i].name;

        taskList.appendChild(li);
    }

}


addBtn.onclick = function () {

    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập tên công việc!");
        return;
    }

    tasks.push({
        id: nextId,
        name: taskName
    });

    nextId++;

    renderTasks();

    taskInput.value = "";
};


renderTasks();