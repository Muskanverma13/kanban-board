import { createElement } from "./utils.js";

export function renderTasks(tasks) {
  ['todo', 'in-progress', 'done'].forEach(id => {
    const col = document.getElementById(id);
    col.querySelectorAll('.task-card').forEach(e => e.remove());
  });

  tasks.forEach(task => {
    const card = createElement("div", "task-card");
    card.setAttribute("draggable", "true");
    card.setAttribute("data-id", task.id);
    card.innerHTML = `<strong>${task.title}</strong><p>${task.desc}</p>`;

    document.getElementById(task.status).appendChild(card);
  });
}
