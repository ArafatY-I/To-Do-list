const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("search");
const filters = document.querySelectorAll(".filters button");
const themeToggle = document.getElementById("themeToggle");

const totalEl = document.getElementById("total");
const doneEl = document.getElementById("done");
const pendingEl = document.getElementById("pending");

let currentFilter = "all";

// Date
document.getElementById("date").innerText = new Date().toDateString();

// Load
document.addEventListener("DOMContentLoaded", renderTasks);

addBtn.onclick = addTask;
taskInput.addEventListener("keypress", e => e.key === "Enter" && addTask());
searchInput.oninput = renderTasks;

// Theme
themeToggle.onclick = () => {
    document.body.classList.toggle("light");
    themeToggle.innerText = document.body.classList.contains("light") ? "🌞" : "🌙";
};

filters.forEach(btn => {
    btn.onclick = () => {
        filters.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    };
});

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    if (!taskInput.value.trim()) return;
    const tasks = getTasks();
    tasks.push({ text: taskInput.value, completed: false });
    saveTasks(tasks);
    taskInput.value = "";
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";
    let tasks = getTasks();

    const search = searchInput.value.toLowerCase();

    tasks = tasks.filter(t => t.text.toLowerCase().includes(search));
    if (currentFilter === "completed") tasks = tasks.filter(t => t.completed);
    if (currentFilter === "pending") tasks = tasks.filter(t => !t.completed);

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">🗑</button>
        `;
        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(index) {
    const tasks = getTasks();
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks();
}

function deleteTask(index) {
    const tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
}

function updateStats() {
    const tasks = getTasks();
    totalEl.innerText = tasks.length;
    doneEl.innerText = tasks.filter(t => t.completed).length;
    pendingEl.innerText = tasks.filter(t => !t.completed).length;
}
