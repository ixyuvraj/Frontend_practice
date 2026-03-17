document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input"); //the text

  const addTaskButton = document.getElementById("add-task-btn"); //the button to add

  const todoList = document.getElementById("todo-list"); //where we will be injecting our items

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  const renderTasks = (task) => {
    const li =  document.createElement('li')
    li.setAttribute('data-id', task.id);
    if(task.completed) li.classList.add('completed');
    li.innerHTML = `
    <span>${task.text}</span>
    <button>delete</button>`;

    li.addEventListener('click', (e)=>{
        if(e.target.tagName === 'BUTTON') return
        task.completed = !task.completed;

        li.classList.toggle('completed');
        saveTasks();
    });

    li.querySelector('button').addEventListener('click', (e) => {
        e.stopPropagation() //prevent togfle from firing 
        tasks = tasks.filter((t) => t.id !== task.id );
        li.remove();
        saveTasks();
    } );

    todoList.appendChild(li);
  };

    


  

  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks(newTask);

    todoInput.value = ""; // clearing the input
    console.log(tasks);
  });

  

  tasks.forEach(task => renderTasks(task));


  
  
});
