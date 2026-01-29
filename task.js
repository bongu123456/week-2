// task.js

// Import validator functions
import { validateTitle, validatePriority, validateDueDate } from "./validator.js";

const tasks = [];
let idCounter = 1;

// 1. Add new task
function addTask(title, priority, dueDate) {
  if (!validateTitle(title)) {
    return "Error: Title must be at least 3 characters";
  }

  if (!validatePriority(priority)) {
    return "Error: Priority must be low, medium, or high";
  }

  if (!validateDueDate(dueDate)) {
    return "Error: Due date must be a future date";
  }

  let newTask = {
    id: idCounter,
    title: title,
    priority: priority,
    dueDate: dueDate,
    completed: false
  };

  tasks.push(newTask);
  idCounter++;

  return "Task Added Successfully!";
}

// 2. Get all tasks
function getAllTasks() {
  return tasks;
}

// 3. Mark task as complete
function completeTask(taskId) {
  let task = tasks.find(function(t) {
    return t.id === taskId;
  });

  if (task) {
    task.completed = true;
    return "Task Marked as Completed!";
  }

  return "Task Not Found!";
}

// Export functions
export { addTask, getAllTasks, completeTask };
