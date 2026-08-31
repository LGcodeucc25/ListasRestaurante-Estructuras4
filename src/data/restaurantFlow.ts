import { OrderProcessList } from "../models/OrderProcessList";

export function createRestaurantFlow(): OrderProcessList {
  const list = new OrderProcessList();

  list.append("Solicitar pedido", "Cliente");
  list.append("Recoger pedido", "Mozo");
  list.append("Elaborar pedido", "Cocina");
  list.append("Servir pedido", "Mozo");
  list.append("Solicitar cuenta", "Cliente");
  list.append("Pedir cuenta", "Mozo");
  list.append("Recibir pedido", "Caja");
  list.append("Esperar", "Caja");
  list.append("Calcular total", "Caja");
  list.append("Pagar pedido", "Cliente");

  return list;
}
