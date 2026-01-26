//app.js-Main application

import{addTask,getAllTasks,completeTask}from"./task.js";

// 1. Add some tasks
console.log(addTask("Learn JS","high","2026-02-01"));
console.log(addTask("Finish Assignment","medium","2026-01-25"));
console.log(addTask("Workout","low","2026-01-30"));

// 2. Display all tasks
console.log("All Tasks:",getAllTasks());

// 3. Complete a task
console.log(completeTask(2));

// 4. Display all tasks again
console.log("Updated Tasks:",getAllTasks());
