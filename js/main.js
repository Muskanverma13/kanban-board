import { renderTasks } from "./dom.js";
import { setupFormHandler } from "./events.js";
import { setupDragAndDrop } from "./dragdrop.js";
import { loadTasks } from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
  const tasks = loadTasks();
  renderTasks(tasks);
  setupFormHandler();
  setupDragAndDrop();
});
