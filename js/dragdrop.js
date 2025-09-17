import { loadTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./dom.js";

export function setupDragAndDrop() {
  let draggedId = null;

  document.addEventListener("dragstart", (e) => {
    if (e.target.classList.contains("task-card")) {
      draggedId = e.target.dataset.id;
    }
  });

  document.querySelectorAll(".column").forEach((col) => {
    col.addEventListener("dragover", (e) => e.preventDefault());

    col.addEventListener("drop", (e) => {
      e.preventDefault();
      if (!draggedId) return;

      const tasks = loadTasks();
      const task = tasks.find(t => t.id === draggedId);
      if (task) {
        task.status = col.id;
        saveTasks(tasks);
        renderTasks(tasks);
      }
    });
  });
}
