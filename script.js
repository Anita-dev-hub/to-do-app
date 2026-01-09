const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
 
function renderTodos(filter = "all") {
  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (filter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  if (filter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
      <span>${todo.text}</span>
      <div>
        <button class="complete-btn">✔</button>
        <button class="delete-btn">✖</button>
      </div>
    `;

    // Complete
    li.querySelector(".complete-btn").addEventListener("click", () => {
      todos[index].completed = !todos[index].completed;
      saveAndRender();
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", () => {
      todos.splice(index, 1);
      saveAndRender();
    });

    todoList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  todos.push({
    text,
    completed: false
  });

  input.value = "";
  saveAndRender();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    renderTodos(filter);
  });
});

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  const activeFilter = document.querySelector(".filters .active").dataset.filter;
  renderTodos(activeFilter);
}

renderTodos();
