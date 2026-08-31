import "./style.css";
import { createRestaurantFlow } from "./data/restaurantFlow";
import { render, RendererElements } from "./ui/renderer";
import { Role } from "./models/OrderStep";

const VALID_ROLES: Role[] = ["Cliente", "Mozo", "Cocina", "Caja"];

const orderList = createRestaurantFlow();

const elements: RendererElements = {
  legend: document.getElementById("legend") as HTMLElement,
  currentPanel: document.getElementById("current-panel") as HTMLElement,
  stepsList: document.getElementById("steps-list") as HTMLElement,
};

function refresh(): void {
  render(orderList, elements);
}

function parseRole(input: string | null): Role | null {
  if (!input) return null;
  const normalized = input.trim();
  const match = VALID_ROLES.find(
    (role) => role.toLowerCase() === normalized.toLowerCase()
  );
  return match ?? null;
}

document.getElementById("btn-advance")?.addEventListener("click", () => {
  orderList.advance();
  refresh();
});

document.getElementById("btn-insert")?.addEventListener("click", () => {
  const task = window.prompt("Nombre del nuevo paso:");
  if (!task) return;

  const roleInput = window.prompt(
    `Rol del paso (${VALID_ROLES.join(", ")}):`
  );
  const role = parseRole(roleInput);
  if (!role) {
    window.alert("Rol inválido.");
    return;
  }

  const targetTask = window.prompt("¿Después de qué paso se inserta?");
  if (!targetTask) return;

  const inserted = orderList.insertAfter(targetTask, task, role);
  if (!inserted) {
    window.alert(`No se encontró el paso "${targetTask}".`);
    return;
  }
  refresh();
});

document.getElementById("btn-remove")?.addEventListener("click", () => {
  const task = window.prompt("Nombre del paso a eliminar:");
  if (!task) return;

  const removed = orderList.remove(task);
  if (!removed) {
    window.alert(`No se encontró el paso "${task}".`);
    return;
  }
  refresh();
});

refresh();
