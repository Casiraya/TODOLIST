document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const itemsLeft = document.getElementById('items-left');
    const clearBtn = document.getElementById('clear-completed');
    const dateDisplay = document.getElementById('date-display');
    const themeBtn = document.getElementById('theme-btn'); // New theme button

    // Show current date
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    dateDisplay.innerText = new Date().toLocaleDateString(undefined, options);

    // State initialization
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentTheme = localStorage.getItem('taskmaster_theme') || 'light';

    // Apply the saved theme on load
    const applyTheme = (theme) => {
        document.body.setAttribute('data-theme', theme);
        themeBtn.textContent = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
    };
    applyTheme(currentTheme);

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateStats();
    };

    const updateStats = () => {
        const count = tasks.filter(t => !t.completed).length;
        itemsLeft.innerText = `${count} item${count !== 1 ? 's' : ''} left`;
    };

    const renderTasks = () => {
        todoList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            
            // Updated HTML to match the custom CSS classes perfectly
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
                <span>${task.text}</span>
                <button class="delete-btn" data-index="${index}">&times;</button>
            `;
            todoList.appendChild(li);
        });
        updateStats();
    };

    // Add Task
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            todoInput.value = '';
            saveTasks();
            renderTasks();
        }
    });

    // Handle Clicks (Delete & Toggle)
    todoList.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        
        if (e.target.classList.contains('delete-btn')) {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        } else if (e.target.classList.contains('task-checkbox')) {
            tasks[index].completed = e.target.checked;
            saveTasks();
            renderTasks();
        } else if (e.target.tagName === 'SPAN') {
            // Quality of life: Clicking the text also toggles the checkbox
            const checkbox = e.target.previousElementSibling;
            checkbox.checked = !checkbox.checked;
            const textIndex = checkbox.dataset.index;
            tasks[textIndex].completed = checkbox.checked;
            saveTasks();
            renderTasks();
        }
    });

    // Clear Completed
    clearBtn.addEventListener('click', () => {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
    });

    // Theme Toggle Listener
    themeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(currentTheme);
        localStorage.setItem('taskmaster_theme', currentTheme);
    });

    // Initial render
    renderTasks();
});