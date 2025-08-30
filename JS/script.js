var data = [];
// add task
function addTask() {
  const input = document.getElementById("taskInput");
  const tasks = input.value.trim();

  if (tasks !== "") {
    data.push({
      id: Date.now(),
      name: tasks,
      done: false,
    });
    input.value = "";
  }
  renderTasks();
}
//  render task
function renderTasks() {
  const ul = document.getElementById("taskList");
  ul.innerHTML = "";
  data.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
    ${task.name}
    <button onclick="toggle(${index})">Toggle</button>
    <button onclick="deleteTask(${index})">Delete</button>
  `;
    if (task.done) {
      li.style.textDecoration = "line-through";
    }
    ul.appendChild(li);
  });
}
function toggle(index) {
  data[index].done = !data[index].done; 
  renderTasks();
}

function deleteTask(index) {
  data.splice(index, 1);
  renderTasks();
}
function checkAllDone() {
  const allDone = data.length > 0 && data.every(task => task.done);
  if (allDone) {
    console.log("all tasks done");
  }
}

