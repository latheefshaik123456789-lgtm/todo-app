function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let tasks = getTasks();
    tasks.push({ text: task, completed: false });
    saveTasks(tasks);

    displayTasks();
    input.value = "";
}

function deleteTask(index) {
    let tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    displayTasks();
}

function toggleTask(index) {
    let tasks = getTasks();
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    displayTasks();
}

function editTask(index) {
    let tasks = getTasks();

    let newTask = prompt("Edit your task:", tasks[index].text);

    if (newTask !== null && newTask !== "") {
        tasks[index].text = newTask;
        saveTasks(tasks);
        displayTasks();
    }
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let tasks = getTasks();

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleTask(${index})">
            <span style="text-decoration: ${task.completed ? "line-through" : "none"}">
                ${task.text}
            </span>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">X</button>
        `;

        taskList.appendChild(li);
    });
}

window.onload = displayTasks;
