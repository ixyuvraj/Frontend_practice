document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");

  const addTaskBtn = document.getElementById("add-task-btn");

  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks4")) || [];

  const saveTasks = () => {
    localStorage.setItem("tasks4", JSON.stringify(tasks));
  };

  const renderTasks = (task) => {
    const li = document.createElement("li");
    li.setAttribute("data-id", tasks.id);
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>`;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;

      task.completed = !task.completed;

      li.classList.toggle("completed");
      saveTasks();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTasks();
    });

    todoList.appendChild(li);
  };

  addTaskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    console.log(newTask.text);

    renderTasks(newTask);
    todoInput.value = "";
  });

  tasks.forEach((task) => renderTasks(task));
});
