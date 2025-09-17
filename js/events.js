import { loadTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./dom.js";

export function setupFormHandler() {
  const form = document.querySelector(".task-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-desc").value.trim();

    if (!title || !desc) return;

    const newTask = {
      id: Date.now().toString(),
      title,
      desc,
      status: "todo"
    };

    const tasks = loadTasks();
    tasks.push(newTask);
    saveTasks(tasks);
    renderTasks(tasks);
    form.reset();
  });
}
