let tasks = [];

const addtask = () => {
  const taskinput = document.getElementById('taskinput');
  const text = taskinput.value.trim();

  if (text) {
    tasks.push({ text: text, completed: false });
    taskinput.value = "";
    updatetasklist();
  }
};

const updateStats = () => {
  const completeTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completeTasks / totalTasks) * 100;

  const progressBar = document.getElementById('progress');
  progressBar.style.width = `${progress}%`;

  document.getElementById('number').innerText = `${completeTasks} / ${totalTasks}`;
};

const updatetasklist = () => {
  const tasklist = document.querySelector('.task-list');
  tasklist.innerHTML = '';

  tasks.forEach((task, index) => {
    const listitem = document.createElement('li');

    listitem.innerHTML = `
     <div class="taskitem ${task.completed ? 'complete': ''}">
        <div class="task">
           <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
           <p>${task.text}</p>
        </div>
         <div class="icon">
             <img src="./img/edit.png" class="edit-btn" data-index="${index}" />
             <img src="./img/bin.png" class="delete-btn" data-index="${index}" />
          </div>
      </div>
     `;

    // 1. Handle Checkbox (Toggle)
    const checkbox = listitem.querySelector('.checkbox');
    checkbox.addEventListener('change', () => {
      tasks[index].completed = !tasks[index].completed;
      updatetasklist();
    });

    // 2. Handle Delete
    const deleteBtn = listitem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      updatetasklist();
    });

    // 3. Handle Edit
    const editBtn = listitem.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => {
      const taskinput = document.getElementById('taskinput');
      taskinput.value = tasks[index].text;
      tasks.splice(index, 1);
      updatetasklist();
      taskinput.focus();
    });

    tasklist.appendChild(listitem);
  });

  updateStats();
};

document.getElementById('newtask').addEventListener('click', function (e) {
  e.preventDefault();
  addtask();
});