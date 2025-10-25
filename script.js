// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Load todos from localStorage on page load
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Render todos
function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodo(${index})">
            <span>${todo.text}</span>
            <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
        `;
        
        todoList.appendChild(li);
    });
    
    // Save to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Add new todo
todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    if (text) {
        todos.push({
            text: text,
            completed: false,
            id: Date.now() // Simple unique ID
        });
        
        todoInput.value = '';
        renderTodos();
    }
});

// Toggle todo completion
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// Delete todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Initial render
renderTodos();
