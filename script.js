let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const dueDate = document.getElementById('dueDate');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');
const searchInput = document.getElementById('searchInput');

// Add Task
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') return alert('Enter a task!');

    const task = {
        id: Date.now(),
        text: taskText,
        priority: prioritySelect.value,
        dueDate: dueDate.value,
        status: 'Pending'
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    dueDate.value = '';
});

// Save Tasks to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
    let filteredTasks = tasks;

    // Filter by Status
    const status = statusFilter.value;
    if (status !== 'All') filteredTasks = filteredTasks.filter(t => t.status === status);

    // Filter by Priority
    const priority = priorityFilter.value;
    if (priority !== 'All') filteredTasks = filteredTasks.filter(t => t.priority === priority);

    // Filter by Search
    const search = searchInput.value.toLowerCase();
    if (search) filteredTasks = filteredTasks.filter(t => t.text.toLowerCase().includes(search));

    taskList.innerHTML = '';
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.priority.toLowerCase()}${task.status === 'Completed' ? ' completed' : ''}`;
        li.innerHTML = `
            <div class="task-details">
                <strong>${task.text}</strong> | ${task.priority} | ${task.dueDate || 'No due date'}
            </div>
            <div class="task-actions">
                <button class="complete" onclick="toggleStatus(${task.id})">${task.status === 'Pending' ? 'Complete' : 'Undo'}</button>
                <button class="edit" onclick="editTask(${task.id})">Edit</button>
                <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Toggle Status
function toggleStatus(id) {
    tasks = tasks.map(t => t.id === id ? {...t, status: t.status === 'Pending' ? 'Completed' : 'Pending'} : t);
    saveTasks();
    renderTasks();
}

// Edit Task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt('Edit task:', task.text);
    if (newText !== null) {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

// Filters
statusFilter.addEventListener('change', renderTasks);
priorityFilter.addEventListener('change', renderTasks);
searchInput.addEventListener('input', renderTasks);

// Initial Render
renderTasks();
