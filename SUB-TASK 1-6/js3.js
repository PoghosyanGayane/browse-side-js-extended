"use strict"

// TASK 5
//Given a list of 'tasks' objects (id, title, done, priority), 4
// build functions to: add, toggleDone, filterByDone, and compute done percentage
function newTaskItem(id, title, done, priority) {
    const task = {};
    task.id = id;
    task.title = title;
    task.done = done;
    task.priority = priority;
    
    return task;
}

function toggleDone(oldTask) {
    const task = {};
    task.id = oldTask.id;
    task.title = oldTask.title;
    task.done = !oldTask.done;
    task.priority = oldTask.priority;
    return task;
}

const listOfTasks = [];

listOfTasks.push(newTaskItem(0, "do homework", false, 3));
listOfTasks.push(newTaskItem(1, "wash cloths", true, 1));
listOfTasks.push(newTaskItem(2, "load dishwasher", false, 4));
listOfTasks.push(newTaskItem(3, "make up living room", false, 5));

console.log(listOfTasks);

const listOfTasksToggled = listOfTasks.map((task) => toggleDone(task));
console.log(listOfTasksToggled);

const listOfDoneTasks = listOfTasks.filter((task) => task.done);
console.log(listOfDoneTasks);

const donePercentage = listOfDoneTasks.length * 100 / listOfTasks.length ;
console.log(`${donePercentage}% of tasks are already done`);