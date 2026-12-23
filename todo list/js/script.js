const STORAGE_KEY = "duckyy-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const dateInput = document.getElementById("task-date");
const priorityInput = document.getElementById("task-priority");
const list = document.getElementById("task-list");
const totalElement = document.getElementById("total");
const completedElement = document.getElementById("completed");
const remainingElement = document.getElementById("remaining");
const taskCountLabel = document.getElementById("task-count-label");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearButton = document.getElementById("clear-completed");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");
const searchInput = document.getElementById("search-input");
const feedback = document.getElementById("form-feedback");

let filter = "all";
let searchTerm = "";

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

dateInput.value = localDateString();

function loadTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];

    // Keep tasks created by the earlier Task Tracker version compatible.
    return stored.filter(task => task && typeof task.text === "string").map((task, index) => ({
      id: task.id || `task-${Date.now()}-${index}`,
      text: task.text,
      completed: Boolean(task.completed),
      date: task.date || localDateString(),
      priority: ["Low", "Medium", "High"].includes(task.priority) ? task.priority : "Medium"
    }));
  } catch (error) {
    console.warn("Duckyy could not read saved tasks:", error);
    return [];
  }
}

let tasks = loadTasks();

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    feedback.textContent = "Your browser could not save the tasks. Check its storage settings.";
    console.error("Duckyy could not save tasks:", error);
  }
}

function formatDate(dateValue) {
  if (!dateValue) return "No date";
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;
  return new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function getVisibleTasks() {
  return tasks.filter(task => {
    const matchesFilter = filter === "all"
      || (filter === "active" && !task.completed)
      || (filter === "completed" && task.completed);
    const matchesSearch = task.text.toLocaleLowerCase().includes(searchTerm);
    return matchesFilter && matchesSearch;
  });
}

function updateStats() {
  const completedCount = tasks.filter(task => task.completed).length;
  const remainingCount = tasks.length - completedCount;
  totalElement.textContent = tasks.length;
  completedElement.textContent = completedCount;
  remainingElement.textContent = remainingCount;
  taskCountLabel.textContent = tasks.length === 1 ? "task" : "tasks";
  clearButton.hidden = completedCount === 0;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.completed ? " is-completed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.className = "task-check";
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.completed ? "active" : "completed"}`);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const main = document.createElement("div");
  main.className = "task-main";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const date = document.createElement("span");
  date.textContent = `▢ ${formatDate(task.date)}`;

  const priority = document.createElement("span");
  priority.className = `priority-pill ${task.priority.toLowerCase()}`;
  priority.textContent = `${task.priority} priority`;

  meta.append(date, priority);
  main.append(text, meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editButton = document.createElement("button");
  editButton.className = "icon-button";
  editButton.type = "button";
  editButton.textContent = "✎";
  editButton.setAttribute("aria-label", `Edit ${task.text}`);
  editButton.title = "Edit task";
  editButton.addEventListener("click", () => startEditing(task, main, text));

  const deleteButton = document.createElement("button");
  deleteButton.className = "icon-button delete";
  deleteButton.type = "button";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
  deleteButton.title = "Delete task";
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  actions.append(editButton, deleteButton);
  item.append(checkbox, main, actions);
  return item;
}

function render() {
  const visibleTasks = getVisibleTasks();
  list.replaceChildren(...visibleTasks.map(createTaskElement));

  emptyState.hidden = visibleTasks.length > 0;
  if (tasks.length === 0) {
    emptyMessage.textContent = "No tasks yet. Add your first little plan!";
  } else if (searchTerm) {
    emptyMessage.textContent = "No tasks match your search. Try another word.";
  } else {
    emptyMessage.textContent = "No tasks in this filter. You're all caught up!";
  }

  updateStats();
}

function addTask(event) {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    feedback.textContent = "Please enter a task before adding it.";
    input.focus();
    return;
  }

  tasks.unshift({
    id: `task-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
    date: dateInput.value || localDateString(),
    priority: priorityInput.value
  });

  input.value = "";
  dateInput.value = localDateString();
  priorityInput.value = "Medium";
  feedback.textContent = "";
  filter = "all";
  searchInput.value = "";
  searchTerm = "";
  updateFilterButtons();
  saveTasks();
  render();
  input.focus();
}

function toggleTask(taskId) {
  tasks = tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task);
  saveTasks();
  render();
}

function deleteTask(taskId) {
  tasks = tasks.filter(task => task.id !== taskId);
  saveTasks();
  render();
}

function startEditing(task, container, oldTextElement) {
  const editInput = document.createElement("input");
  editInput.className = "edit-input";
  editInput.type = "text";
  editInput.maxLength = 120;
  editInput.value = task.text;
  editInput.setAttribute("aria-label", "Edit task name");
  container.replaceChild(editInput, oldTextElement);
  editInput.focus();
  editInput.select();

  let finished = false;
  function finish(shouldSave) {
    if (finished) return;
    finished = true;
    const newText = editInput.value.trim();
    if (shouldSave && newText) {
      tasks = tasks.map(item => item.id === task.id ? { ...item, text: newText } : item);
      saveTasks();
    }
    render();
  }

  editInput.addEventListener("keydown", event => {
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") finish(false);
  });
  editInput.addEventListener("blur", () => finish(true));
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  render();
}

function updateFilterButtons() {
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    updateFilterButtons();
    render();
  });
});

form.addEventListener("submit", addTask);
clearButton.addEventListener("click", clearCompleted);
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLocaleLowerCase();
  render();
});

render();
