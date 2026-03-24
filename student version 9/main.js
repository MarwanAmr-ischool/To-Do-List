// ========================
// ✅ Part 1: Select Elements from the DOM
// ========================
let input = document.querySelector("#todo-input");
let submit = document.querySelector(".add-btn");
let todoListDiv = document.querySelector(".todo-list");
let clearAllBtn = document.querySelector(".clear-btn");
let controls = document.querySelector(".controls");
let pendingTodos = document.getElementById("pending");
let completedTodos = document.getElementById("completed");
let allTodos = document.getElementById("all");
let alert = document.querySelector(".alert");
let counter = document.getElementById("counter");

// ========================
// ✅ Part 2: Define Variables for State
// ========================
let countleft = 0;
let countcompleted = 0;
let todosArray = [];

// ========================
// ✅ Part 3: Load Saved Todos from Local Storage
// ========================
getTodosDataFromLocalStorage();
submit.onclick = function () {
    if (input.value != "") {
        if (isHTML(input.value)) { 
            displayAlert("Html tags not allowed", "danger") 
        } else {
            if(submit.value === "Update"){
                editTodoByID(input.getAttribute("data-id"), input.value);
                submit.value = "Add";
                displayAlert("Todo updated successfully", "success") 
            } else {
                addTodoItem(input.value);
                let alltap = document.getElementById("all");
                alltap.click();
                displayAlert("To do added successfully", "success");
            }
            input.value = "";
        }
    } else {
        displayAlert("Please enter data", "danger");   
    }
}

// ========================
// ✅ Part 4: Add or Update a Todo when Button Clicked
// ========================


// ========================
// ✅ Part 5: Add Todo to Array and Save
// ========================
function addTodoItem(todoTitle) {
    let todoItemObj = {
        id: Date.now(),
        title: todoTitle,
        completed: false
    };

    todosArray.push(todoItemObj);
    addTodoItemToHTML(todoItemObj);
    addTodosDataToLocalStorage(todosArray);
}

// ========================
// ✅ Part 6: Render Todo Item on Page
// ========================
function addTodoItemToHTML(todoItemObj) {
    const todoItem = document.createElement("div");
    todoItem.classList.add("todo-item");
    if (todoItemObj.completed) {
        todoItem.classList.add("completed");
    }

    todoItem.setAttribute("data-id", todoItemObj.id);
    todoItem.innerHTML = `
            <input type="checkbox" ${todoItemObj.completed ? "checked" : ""}>
            <span class="todo-text">${todoItemObj.title}</span>
            <div class="btns">
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

    todoListDiv.appendChild(todoItem);
    updateCounter();
}

// ========================
// ✅ Part 7: Toggle Completed Checkbox
// ========================
function toggleTodoStatusById(clickedCheckbox) {
    let todoItemElement = clickedCheckbox.closest(".todo-item");
    let todoId = Number(todoItemElement.dataset.id);
    toggleTodoStatusByIDandTodoItem(todoId, todoItemElement);
}

function toggleTodoStatusByIDandTodoItem(id, todoItemElement) {
    todosArray = todosArray.map(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
            if (todo.completed) {
                todoItemElement.classList.add("completed");
            } else {
                todoItemElement.classList.remove("completed");
            }
        }
        return todo;
    });

    addTodosDataToLocalStorage(todosArray);
    updateCounter();
}

// ========================
// ✅ Part 8: Save Todos to Local Storage
// ========================
function addTodosDataToLocalStorage(todosArray) {
    localStorage.setItem("todos", JSON.stringify(todosArray));
}

// ========================
// ✅ Part 9: Get Todos from Local Storage
// ========================
function getTodosDataFromLocalStorage() {
    let todos = localStorage.getItem("todos");

    if (todos) {
        todosArray = JSON.parse(todos);
        todoListDiv.innerHTML = "";
        todosArray.forEach(todoItemObj => addTodoItemToHTML(todoItemObj));
    }
}

// ========================
// ✅ Part 10: Delete Todo
// ========================
function deleteTodoByID(todoId) {
    todosArray = todosArray.filter(todo => todo.id !== todoId);
    addTodosDataToLocalStorage(todosArray);
    getTodosDataFromLocalStorage();
}

// ========================
// ✅ Part 11: Edit Todo
// ========================
function editTodoByID(id, text) {
    todosArray = todosArray.map(todo => {
        if (todo.id == id) {
            todo.title = text;
        }
        return todo;
    });

    addTodosDataToLocalStorage(todosArray);
    getTodosDataFromLocalStorage();
}

// ========================
// ✅ Part 12: Filter Tabs (All, Pending, Completed)
// ========================
controls.addEventListener("click", (event) => {
    const id = event.target.id;

    document.querySelectorAll(".controls button").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    if (id === "all") {
        showAllTodos();
    } else if (id === "pending") {
        showPendingTodos();
    } else if (id === "completed") {
        showCompletedTodos();
    }
});

function showAllTodos() {
    todoListDiv.innerHTML = "";
    todosArray.forEach(todo => addTodoItemToHTML(todo));
}

function showPendingTodos() {
    todoListDiv.innerHTML = "";
    todosArray.filter(todo => !todo.completed).forEach(todo => addTodoItemToHTML(todo));
}

function showCompletedTodos() {
    todoListDiv.innerHTML = "";
    todosArray.filter(todo => todo.completed).forEach(todo => addTodoItemToHTML(todo));
}

// ========================
// ✅ Part 13: Listen for Edit/Delete/Check Actions
// ========================
todoListDiv.addEventListener("click", (event) => {
    const target = event.target;
    const parent = target.closest(".todo-item");

    if (!parent) return;

    const id = Number(parent.dataset.id);

    // Handle Delete Button Click
    if (target.classList.contains("delete")) {
        deleteTodoByID(id);
        displayAlert("Task deleted", "danger");
    }
    // Handle Edit Button Click
    else if (target.classList.contains("edit")) {
        input.value = parent.querySelector(".todo-text").textContent;
        submit.value = "Update";
        submit.setAttribute("data-id", id);
        input.focus();
    }
    // Handle Checkbox Click (Toggle Task Status)
    else if (target.type === "checkbox") {
        toggleTodoStatusById(target);
    }
});

// ========================
// ✅ Part 14: Display Temporary Alerts
// ========================
function displayAlert(msg, type) {
    alert.textContent = msg;
    alert.className = `alert ${type}`;
    alert.style.display = "block";
    setTimeout(() => {
        alert.style.display = "none";
    }, 2000);
}

// ========================
// ✅ Part 15: Prevent HTML Tags in Input
// ========================
function isHTML(str) {
    let doc = new DOMParser().parseFromString(str, "text/html");
    return Array.from(doc.body.childNodes).some(node => node.nodeType === 1);
}

// ========================
// ✅ Part 16: Update Task Counter
// ========================
function updateCounter() {
    let completed = todosArray.filter(todo => todo.completed).length;
    let pending = todosArray.length - completed;
    counter.textContent = `${pending} pending | ${completed} completed`;
}

// ========================
// ✅ Part 17: Allow Enter Key to Submit
// ========================
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        submit.click();
    }
});

// ========================
// ✅ Part 18: Clear All Todos
// ========================
clearAllBtn.addEventListener("click", function () {
    if (todosArray.length === 0) {
        displayAlert("No tasks to clear", "danger");
        return;
    }

    todosArray = [];
    todoListDiv.innerHTML = "";
    addTodosDataToLocalStorage(todosArray);
    updateCounter();
    displayAlert("All tasks cleared", "success");
});