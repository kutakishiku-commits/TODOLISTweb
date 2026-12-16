const API = "https://jsonplaceholder.typicode.com/todos";

const addForm = document.getElementById("addForm");
const taskInput = document.getElementById("taskInput");
const activeList = document.getElementById("activeList");
const doneList = document.getElementById("doneList");
const dropdownMenu = document.getElementById("dropdownMenu");

let tasks = [
  { id: 1, title: "Go shopping", done: false },
  { id: 2, title: "Short exercise", done: false },
  { id: 3, title: "Meditation", done: false },
  { id: 4, title: "Reading", done: true }
];

// Запрос к API с проверкой интернета
async function sendToApi(url, method, data) {
  if (!navigator.onLine) {
    alert("Нет подключения к интернету");
    return null;
  }

  const res = await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined
  });

  return await res.json();
}

// Отрисовка списка задач
function render() {
  activeList.innerHTML = "";
  doneList.innerHTML = "";

  for (const task of tasks) {
    const card = document.createElement("div");
    card.className = task.done ? "pill done" : "pill";
    card.innerHTML = '<button class="check"></button><span class="pill-title"></span><button class="del">×</button>';

    const title = card.querySelector(".pill-title");
    title.textContent = task.title;

    card.querySelector(".check").onclick = title.onclick = function () {
      task.done = !task.done;
      render();
      sendToApi(API + "/" + task.id, "PATCH", { completed: task.done });
    };

    card.querySelector(".del").onclick = function () {
      tasks = tasks.filter((item) => item.id !== task.id);
      render();
      sendToApi(API + "/" + task.id, "DELETE");
    };

    (task.done ? doneList : activeList).appendChild(card);
  }
}

// Добавление новой задачи (мгновенно)
addForm.onsubmit = function (e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), title: text, done: false });
  taskInput.value = "";
  addForm.classList.remove("open");
  render();

  sendToApi(API, "POST", { title: text, completed: false });
};

// Меню и кнопка + на телефоне
document.getElementById("menuBtn").onclick = function (e) {
  e.stopPropagation();
  dropdownMenu.classList.toggle("open");
};

document.onclick = function () {
  dropdownMenu.classList.remove("open");
};

document.getElementById("fabBtn").onclick = function () {
  addForm.classList.toggle("open");
  taskInput.focus();
};

document.getElementById("completeAllBtn").onclick = function () {
  tasks.forEach((task) => (task.done = true));
  render();
};

document.getElementById("clearDoneBtn").onclick = function () {
  tasks = tasks.filter((task) => !task.done);
  render();
};

render();