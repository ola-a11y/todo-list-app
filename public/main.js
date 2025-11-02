// --- 1. DOM Elements ---
const Push = document.querySelector('#Push');
const tasks = document.querySelector('#tasks');
const newTask = document.querySelector('#newTask input');
const Count_value = document.querySelector('.Count_value');

// --- 2. Add New Task ---
Push.onclick = function () {
    const taskText = newTask.value.trim();
    if (taskText.length === 0) {
        alert("Please Enter a Task");
        return;
    }
    createTaskElement(taskText, false);
    newTask.value = "";
    updateState();
};

// --- 3. Create Task Element ---
function createTaskElement(taskText, isChecked) {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("taskCheckbox");
    checkbox.checked = isChecked;

    const taskTextSpan = document.createElement("span");
    taskTextSpan.id = "taskname";
    taskTextSpan.textContent = taskText;

    const editButton = document.createElement("button");
    editButton.classList.add("edit");
    editButton.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete");
    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

    // --- Event Listeners ---
    deleteButton.onclick = () => {
        if (confirm("Are you sure you want to delete?")) {
            taskDiv.remove();
            updateState();
        }
    };
    
    editButton.onclick = () => {
        newTask.value = taskTextSpan.textContent;
        taskDiv.remove();
        updateState();
        newTask.focus();
    };

    checkbox.onchange = () => {
        toggleCompletedStyle(taskTextSpan, checkbox.checked);
        updateState();
    };
    
    // --- Initial Style & Append ---
    if (isChecked) {
        toggleCompletedStyle(taskTextSpan, true);
    }

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(taskTextSpan);
    taskDiv.appendChild(editButton);
    taskDiv.appendChild(deleteButton);
    
    if (isChecked) {
        tasks.appendChild(taskDiv);
    } else {
        tasks.prepend(taskDiv);
    }
}

// --- 4. Toggle Completed Style ---
function toggleCompletedStyle(taskTextElement, isChecked) {
    if (isChecked) {
        taskTextElement.style.textDecoration = "line-through";
        taskTextElement.style.color = "#aaa";
    } else {
        taskTextElement.style.textDecoration = "none";
        taskTextElement.style.color = "#333";
    }
}

// --- 5. Update State (Save & Count) ---
function updateState() {
    const tasksArray = [];
    let incompleteCount = 0;
    const taskElements = document.querySelectorAll('.task');

    taskElements.forEach(taskDiv => {
        const checkbox = taskDiv.querySelector(".taskCheckbox");
        const taskTextSpan = taskDiv.querySelector("#taskname");

        if (!checkbox.checked) {
            incompleteCount++;
        }
        tasksArray.push({
            text: taskTextSpan.textContent,
            checked: checkbox.checked
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasksArray));
    Count_value.innerHTML = incompleteCount;
}

// --- 6. Load Tasks ---
const loadTasks = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.innerHTML = ""; 
    savedTasks.forEach(task => {
        createTaskElement(task.text, task.checked);
    });
    updateState();
};

// --- 7. Initial Load ---
window.onload = loadTasks;