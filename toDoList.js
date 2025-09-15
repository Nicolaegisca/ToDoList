// Declare an empty array to hold the tasks
let tasks = [];

// Function to add a new task
function addTask() {
    // Get the value from the input field
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    // Check if the input is not empty
    if (taskText !== '') {
        // Add the task to the tasks array
        tasks.push(taskText);

        // Clear the input field
        taskInput.value = '';

        // Call the function to display the tasks
        displayTasks();
    } else {
        // Alert user if input is empty
        alert('Please enter a task!');
    }
}

// Function to display the tasks
function displayTasks() {
    // Get the task list element
    const taskList = document.getElementById('taskList');

    // Clear the current list
    taskList.innerHTML = '';

    // Check if there are no tasks
    if (tasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message';
        emptyMessage.textContent = 'No tasks yet. Add one above!';
        taskList.appendChild(emptyMessage);
        return;
    }

    // Loop through the tasks array
    tasks.forEach((task, index) => {
        // Create a new list item element
        const listItem = document.createElement('li');
        listItem.className = 'task-item';

        // Create the task text span
        const taskSpan = document.createElement('span');
        taskSpan.className = 'task-text';
        taskSpan.textContent = task;

        // Create the remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove-btn';
        removeButton.onclick = () => removeTask(index);

        // Append the task text and remove button to the list item
        listItem.appendChild(taskSpan);
        listItem.appendChild(removeButton);

        // Append the list item to the task list
        taskList.appendChild(listItem);
    });
}

// Function to remove a task
function removeTask(index) {
    // Remove the task from the tasks array based on its index
    tasks.splice(index, 1);

    // Call the displayTasks function to update the list
    displayTasks();
}

// Function to clear all tasks
function clearAllTasks() {
    // Check if there are tasks to clear
    if (tasks.length === 0) {
        alert('No tasks to clear!');
        return;
    }

    // Confirm with the user before clearing all tasks
    const confirmClear = confirm(`Are you sure you want to clear all ${tasks.length} task(s)?`);

    if (confirmClear) {
        // Clear the tasks array
        tasks = [];

        // Call the displayTasks function to update the list
        displayTasks();

        // Show confirmation message
        alert('All tasks have been cleared!');
    }
}

// Add event listener for Enter key to add task
document.addEventListener('DOMContentLoaded', function () {
    const taskInput = document.getElementById('taskInput');

    // Add event listener for Enter key press
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});
