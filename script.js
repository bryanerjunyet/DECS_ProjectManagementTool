// Global task storage
let tasks = [];
let task_cards = [];

// Event listener to add new task
document.querySelector('.new-task').addEventListener('click', function () {
    window.location.href = 'new-task.html';
});

// Sort options toggle
document.querySelector('.sort-button-container').addEventListener('click', function () {
    document.querySelector('.sort-options').classList.toggle('hidden');
});

// Event listener for sorting options
document.querySelectorAll('.sort-option').forEach(option => {
    option.addEventListener('click', function () {
        const sortType = this.dataset.sort;
        sortTasks(sortType);
        document.querySelector('.sort-options').classList.add('hidden'); // Hide options after selection
    });
});

// Event listener for clicks on sorting options
document.querySelector('.sort-options').addEventListener('click', function (event) {
    const sortOption = event.target.dataset.sort;

    switch (sortOption) {
        case 'urgent-low':
            tasks.sort((a, b) => {
                const priorities = ['low', 'medium', 'high', 'urgent'];
                return priorities.indexOf(a.priority) - priorities.indexOf(b.priority);
            });
            break;
        case 'low-urgent':
            tasks.sort((a, b) => {
                const priorities = ['low', 'medium', 'high', 'urgent'];
                return priorities.indexOf(b.priority) - priorities.indexOf(a.priority);
            });
            break;
        case 'latest-oldest':
            tasks.sort((a, b) => b.id - a.id);
            break;
        case 'oldest-latest':
            tasks.sort((a, b) => a.id - b.id);
            break;
        default:
            break;
    }

    renderTasks();
    document.querySelector('.sort-options').classList.add('hidden');
});

// Function to sort tasks based on selected criteria
function sortTasks(sortType) {
    switch (sortType) {
        case 'urgent-low':
            tasks.sort((a, b) => priorityToValue(a.priority) - priorityToValue(b.priority));
            break;
        case 'low-urgent':
            tasks.sort((a, b) => priorityToValue(b.priority) - priorityToValue(a.priority));
            break;
        case 'latest-oldest':
            tasks.sort((a, b) => b.id - a.id);
            break;
        case 'oldest-latest':
            tasks.sort((a, b) => a.id - b.id);
            break;
    }
    renderTasks();
}

// Helper function to convert priority to a numeric value for sorting
function priorityToValue(priority) {
    switch (priority.toLowerCase()) {
        case 'urgent':
            return 4;
        case 'high':
            return 3;
        case 'medium':
            return 2;
        case 'low':
            return 1;
        default:
            return 0;
    }
}

function renderTasks() {
    const taskBoard = document.querySelector('.task-board');
    taskBoard.innerHTML = ''; // Clear the existing tasks

    tasks.forEach(task => {
        const newTaskCard = document.createElement('div');
        newTaskCard.className = `task-card ${task.priority.toLowerCase()}`; // Add a class for color coding
        newTaskCard.dataset.taskId = task.id; // Store the task ID in a data attribute

        // Create a container for priority and position it at the top right
        const priorityTag = document.createElement('div');
        priorityTag.className = `priority-tag ${task.priority.toLowerCase()}`; // Add classes for styling
        priorityTag.textContent = task.priority.toUpperCase();
        newTaskCard.appendChild(priorityTag);

        const taskTitle = document.createElement('h3');
        taskTitle.textContent = task.name;
        newTaskCard.appendChild(taskTitle);

        // Remove the user image element
        // const userImg = document.createElement('img');
        // userImg.src = task.userImg; // Replace with actual path to the user's image
        // userImg.alt = 'User';
        // newTaskCard.appendChild(userImg);

        const storyPoints = document.createElement('p');
        storyPoints.textContent = `Story Points: ${task.storyPoint}`;
        storyPoints.className = 'story-points';
        newTaskCard.appendChild(storyPoints);

        const tagContainer = document.createElement('div');
        tagContainer.className = 'tags';
        task.tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'tag';
            tagSpan.textContent = tag;
            tagContainer.appendChild(tagSpan);
        });
        newTaskCard.appendChild(tagContainer);

        newTaskCard.addEventListener('click', () => {
            openTaskDetails(task.id);
        });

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

// // Load tasks when the page loads
// document.addEventListener('DOMContentLoaded', function () {
//     if (window.location.pathname.endsWith('index.html')) {
//         renderTasks();
//     }
// });

// Load tasks when the page loads
document.addEventListener('DOMContentLoaded', function () {
    console.log("running here?");
    // if (window.location.pathname.endsWith('index.html')) {
    tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    console.log("running?");
    sortTasks('oldest-latest'); // Default sort

    renderTasks();
    // }
    // // Optional: Periodically check for updates (not recommended for performance reasons)
    // setInterval(() => {
    //     tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    //     renderTasks();
    //     console.log("here?");
    // }, 100); // Check every 5 seconds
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


// // Add event listener to the document for any clicks
// document.addEventListener('click', function () {
//     console.log("Document clicked, rendering tasks...");
//     renderTasks();
// });