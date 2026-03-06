"use strict";
// SUB-TASK 9 
// Build a dynamic 'Todo List' UI: 
// add items, mark done (class toggle), and delete items 

// SUB-TASK 10
// Upgrade your Todo List: use event delegation
// to handle delete/toggle clicks for all items with 
// one listener on the container 

// SUB-TASK 15 
// Persist your Todo List to localStorage. 
// On page load, restore items. Keep the UI and storage in sync

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const toDoList = document.createElement("ul");
document.body.appendChild(toDoList);

const addBtn = document.querySelector("#add-btn");
const input = document.querySelector("#new-task");

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function createTodoElement(todo) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.done) span.classList.add("done");

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";

    delBtn.addEventListener("click", () => {
        todos = todos.filter(t => t.text !== todo.text);
        li.remove();
        saveTodos();
    });

    li.appendChild(span);
    li.appendChild(delBtn);

    return li;
}

function addNewListItem() {
    const taskName = input.value.trim();
    if (taskName === "") return;

    if (todos.some(todo => todo.text === taskName)) {
        alert("You already have a todo with that name");
        return;
    }

    const newTodo = {
        text: taskName,
        done: false
    };

    todos.push(newTodo);
    saveTodos();

    const li = createTodoElement(newTodo);
    toDoList.appendChild(li);

    input.value = "";
}

todos.forEach(todo => {
    const li = createTodoElement(todo);
    toDoList.appendChild(li);
});

addBtn.addEventListener("click", addNewListItem);

toDoList.addEventListener("click", (event) => {
    if (!event.target.matches("span")) 
        return;

    const taskName = event.target.textContent;

    const todo = todos.find(t => t.text === taskName);

    todo.done = !todo.done;
    event.target.classList.toggle("done");

    saveTodos();
});