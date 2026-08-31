export type Role = "Cliente" | "Mozo" | "Cocina" | "Caja";
export type Status = "pending" | "active" | "done";

export class OrderStep {
  task: string;
  role: Role;
  status: Status;
  next: OrderStep | null;

  constructor(task: string, role: Role) {
    this.task = task;
    this.role = role;
    this.status = "pending";
    this.next = null;
  }
}
