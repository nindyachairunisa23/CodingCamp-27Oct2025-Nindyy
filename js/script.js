const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterBtn = document.getElementById("filter-btn");

let todos = [];

function renderTodos(filter = "all") {
  todoList.innerHTML = "";

  let filteredTodos = todos;
  if (filter === "completed") filteredTodos = todos.filter(t => t.completed);
  if (filter === "pending") filteredTodos = todos.filter(t => !t.completed);

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `
      <tr class="no-task"><td colspan="4">No task found</td></tr>
    `;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="${todo.completed ? 'completed' : ''}">${todo.text}</td>
      <td>${todo.date || '-'}</td>
      <td>${todo.completed ? '✅ Done' : '⏳ Pending'}</td>
      <td>
        <button class="done-btn" onclick="toggleComplete(${index})">Done</button>
        <button class="delete-btn" onclick="deleteTodo(${index})">Del</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  const date = dateInput.value;
  if (!text) return;

  todos.push({ text, date, completed: false });
  todoInput.value = "";
  dateInput.value = "";
  renderTodos();
});

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos();
});

let filterState = "all";
filterBtn.addEventListener("click", () => {
  if (filterState === "all") filterState = "completed";
  else if (filterState === "completed") filterState = "pending";
  else filterState = "all";

  filterBtn.textContent = FILTER (${filterState.toUpperCase()});
  renderTodos(filterState);
});

renderTodos();