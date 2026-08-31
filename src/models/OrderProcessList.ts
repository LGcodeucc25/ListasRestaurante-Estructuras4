import { OrderStep, Role } from "./OrderStep";

export class OrderProcessList {
  private head: OrderStep | null = null;
  private tail: OrderStep | null = null;
  private length = 0;

  append(task: string, role: Role): OrderStep {
    const node = new OrderStep(task, role);
    if (!this.head || !this.tail) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
    return node;
  }

  advance(): OrderStep | null {
    const active = this.current();

    if (!active) {
      if (!this.head) return null;
      this.head.status = "active";
      return this.head;
    }

    active.status = "done";
    if (active.next) {
      active.next.status = "active";
      return active.next;
    }
    return null;
  }

  current(): OrderStep | null {
    let node = this.head;
    while (node) {
      if (node.status === "active") return node;
      node = node.next;
    }
    return null;
  }

  insertAfter(targetTask: string, task: string, role: Role): boolean {
    const target = this.find(targetTask);
    if (!target) return false;

    const node = new OrderStep(task, role);
    node.next = target.next;
    target.next = node;
    if (target === this.tail) {
      this.tail = node;
    }
    this.length++;
    return true;
  }

  remove(task: string): boolean {
    let prev: OrderStep | null = null;
    let node = this.head;

    while (node) {
      if (node.task === task) {
        if (prev) {
          prev.next = node.next;
        } else {
          this.head = node.next;
        }
        if (node === this.tail) {
          this.tail = prev;
        }
        this.length--;
        return true;
      }
      prev = node;
      node = node.next;
    }
    return false;
  }

  find(task: string): OrderStep | null {
    let node = this.head;
    while (node) {
      if (node.task === task) return node;
      node = node.next;
    }
    return null;
  }

  toArray(): OrderStep[] {
    const steps: OrderStep[] = [];
    let node = this.head;
    while (node) {
      steps.push(node);
      node = node.next;
    }
    return steps;
  }

  get size(): number {
    return this.length;
  }
}
