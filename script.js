let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!title || !dueDate) {
        alert("Title and Due Date are required!");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        description,
        dueDate,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    checkReminder();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <small>Due: ${task.dueDate}</small><br><br>
            <button class="complete-btn" onclick="toggleComplete(${task.id})">
                ${task.completed ? "Undo" : "Complete"}
            </button>
            <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newTitle = prompt("Edit Title:", task.title);
    const newDesc = prompt("Edit Description:", task.description);
    const newDate = prompt("Edit Due Date (YYYY-MM-DD):", task.dueDate);

    if (newTitle && newDate) {
        task.title = newTitle;
        task.description = newDesc;
        task.dueDate = newDate;
        saveTasks();
        renderTasks();
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

function checkReminder() {
    const today = new Date().toISOString().split("T")[0];

    tasks.forEach(task => {
        if (!task.completed && task.dueDate === today) {
            alert(`Reminder: Task "${task.title}" is due today!`);
        }
    });
}

renderTasks();
checkReminder();