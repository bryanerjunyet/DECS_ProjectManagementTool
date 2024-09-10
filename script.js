// Global task storage
let tasks = [];
let task_cards = [];

// Event listener to add new task
document.querySelector('.new-task').addEventListener('click', function () {
    window.location.href = 'new-task.html';
});


// Function to render tasks in the Product Backlog
function renderTasks() {
    const taskBoard = document.querySelector('.task-board');
    taskBoard.innerHTML = '';

    tasks.forEach(task => {
        console.log(task);
        const newTaskCard = document.createElement('div');
        newTaskCard.className = `task-card ${task.priority.toLowerCase()} ${task.id}`; // Add a class for color coding
        // newTaskCard.className = String(task.id);
        newTaskCard.dataset.taskId = task.id; // Add a data attribute to store the task ID

        const taskTitle = document.createElement('h3');
        taskTitle.textContent = task.name;
        newTaskCard.appendChild(taskTitle);

        const userImg = document.createElement('img');
        userImg.src = task.userImg; // Example image; replace with actual path
        userImg.alt = 'User';
        newTaskCard.appendChild(userImg);

        const taskDetail = document.createElement('p');
        taskDetail.textContent = `${task.tag}: ${task.description}`;
        newTaskCard.appendChild(taskDetail);

        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = task.priority.toUpperCase();
        newTaskCard.appendChild(tag);

        newTaskCard.addEventListener('click', () => {
            console.log("clicked", task.id);
            openTaskDetails(task.id);
        });

        task_cards.push(newTaskCard.dataset.taskId);
        console.log(task_cards);
        taskBoard.appendChild(newTaskCard);
    });
}

// Function to open task details page
function openTaskDetails(task) {
    window.location.href = `task-details.html?taskId=${task.id}&taskName=${encodeURIComponent(task.name)}&taskDescription=${encodeURIComponent(task.description)}&taskPriority=${task.priority}`;

}

// Event listener for clicks on task cards
document.querySelector('.task-board').addEventListener('click', function (event) {
    // Check if the clicked element is a task card or a child of a task card
    const taskCard = event.target.closest('.task-card');
    const taskId = taskCard.className.match(/\b\d+\b/)[0];
    const task = tasks.find(t => t.id === parseInt(taskId));
    console.log("here got", tasks);
    console.log("here got mah", taskId);
    console.log("here got leh", task);

    console.log("correct", task);
    if (task) {
        // const taskId = taskCard.dataset.taskId; // Get the task ID from the data attribute
        openTaskDetails(task); // Navigate to task-details page
    }
});


// Function to delete a task
function deleteTask(taskId) {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks(); // Refresh the product backlog
    }
}


// Function to save a new task
function saveTask(task) {
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    window.location.href = 'index.html';
}

// Function to edit a task
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        // Fill in the form with task data
        document.querySelector('#taskName').value = task.name;
        document.querySelector('#description').value = task.description;
        // And other fields...
        window.location.href = 'edit-task.html';
    }
}

// Load tasks when the page loads
document.addEventListener('DOMContentLoaded', function () {
    console.log("running here?");
    // if (window.location.pathname.endsWith('index.html')) {
    tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    console.log("running?");
    renderTasks();
    // }
});


// Show/hide filter options when clicking the filter button
document.querySelector('.filter-button').addEventListener('click', function () {
    document.querySelector('.filter-options').classList.toggle('hidden');
});

// Apply filters when the "Apply Filters" button is clicked
document.querySelector('.apply-filters').addEventListener('click', function () {
    const selectedTags = Array.from(document.querySelectorAll('.filter-tags input:checked')).map(input => input.value);
    filterTasks(selectedTags);
    document.querySelector('.filter-options').classList.add('hidden'); // Hide filter options after applying filters
});

// Function to filter tasks based on selected tags
function filterTasks(selectedTags) {
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach(card => {
        const taskTags = Array.from(card.querySelectorAll('.tags .tag')).map(tag => tag.textContent.trim());
        
        // Show card if it contains all selected tags
        if (selectedTags.every(tag => taskTags.includes(tag))) {
            card.style.display = 'block'; // Show the task
        } else {
            card.style.display = 'none'; // Hide the task
        }
    });
}

// Task form submission
document.querySelector('#taskForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const taskName = document.querySelector('#taskName').value;
    const description = document.querySelector('#description').value;
    const tag = document.querySelector('#tag').value;
    const priority = document.querySelector('#priority').value;

    const newTask = {
        id: Date.now(),
        name: taskName,
        description: description,
        tag: tag,
        priority: priority,
        userImg: 'user2.jpg' // Example image path
    };

    saveTask(newTask);
});