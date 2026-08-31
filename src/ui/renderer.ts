import { OrderProcessList } from "../models/OrderProcessList";
import { OrderStep, Role } from "../models/OrderStep";

export interface RendererElements {
  legend: HTMLElement;
  currentPanel: HTMLElement;
  stepsList: HTMLElement;
}

const ROLE_ORDER: Role[] = ["Cliente", "Mozo", "Cocina", "Caja"];

function escapeHtml(value: string): string {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function renderLegend(container: HTMLElement): void {
  container.innerHTML = ROLE_ORDER.map(
    (role) => `
      <div class="legend-item">
        <span class="legend-swatch role-${role}"></span>
        <span>${role}</span>
      </div>
    `
  ).join("");
}

function renderStepCard(step: OrderStep): string {
  const checkmark = step.status === "done" ? '<span class="step-check">✔</span>' : "";
  return `
    <article class="step-card role-${step.role} status-${step.status}">
      ${checkmark}
      <h3 class="step-task">${escapeHtml(step.task)}</h3>
      <p class="step-role">${step.role}</p>
    </article>
  `;
}

function renderSteps(list: OrderProcessList, container: HTMLElement): void {
  const steps = list.toArray();
  container.innerHTML = steps.map(renderStepCard).join("");
}

function renderCurrentPanel(list: OrderProcessList, container: HTMLElement): void {
  const active = list.current();
  if (!active) {
    container.textContent =
      list.size === 0 ? "No hay pasos en el flujo." : "La orden ha finalizado.";
    return;
  }
  container.textContent = `Paso actual: ${active.task} (${active.role})`;
}

export function render(list: OrderProcessList, elements: RendererElements): void {
  renderLegend(elements.legend);
  renderSteps(list, elements.stepsList);
  renderCurrentPanel(list, elements.currentPanel);
}
