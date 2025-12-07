const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');


// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];


displayTasks();


addBtn.addEventListener('click', addTask);


taskInput.addEventListener('keydown', (e) => {
if (e.key === 'Enter') addTask();
});


function addTask() {
const taskText = taskInput.value.trim();
if (taskText === "") return;


tasks.push({ text: taskText, completed: false });
saveTasks();
displayTasks();
taskInput.value = "";
}


function displayTasks() {
taskList.innerHTML = "";


tasks.forEach((task, index) => {
const li = document.createElement('li');
if (task.completed) li.classList.add('completed');


const checkbox = document.createElement('input');
checkbox.type = "checkbox";
checkbox.checked = task.completed;
checkbox.addEventListener("change", () => toggleComplete(index));


const span = document.createElement('span');
span.textContent = task.text;


li.appendChild(checkbox);
li.appendChild(span);


const deleteBtn = document.createElement('button');
deleteBtn.textContent = "🗑️";
deleteBtn.className = "delete";
deleteBtn.addEventListener("click", () => deleteTask(index));
li.appendChild(deleteBtn);
taskList.appendChild(li);
});
}


function toggleComplete(index) {
tasks[index].completed = !tasks[index].completed;
saveTasks();
displayTasks();
}


function deleteTask(index) {
tasks.splice(index, 1);
saveTasks();
displayTasks();
}


function saveTasks() {
localStorage.setItem('tasks', JSON.stringify(tasks));
}