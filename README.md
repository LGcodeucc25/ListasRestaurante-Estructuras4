# Restaurante Listas

Taller de Estructuras de Datos: **listas enlazadas simples**, usando como caso de estudio el flujo BPMN de una orden en un restaurante.

## Caso de estudio

Una orden atraviesa una secuencia ordenada de pasos, desde que el cliente la solicita hasta que paga la cuenta. Cada paso tiene una tarea y un responsable (Cliente, Mozo, Cocina o Caja). Ese flujo se modela como una **lista enlazada simple**:

- Cada paso es un **nodo** (`OrderStep`) con `task`, `role`, `status` y una referencia `next` al siguiente nodo.
- La lista (`OrderProcessList`) guarda únicamente punteros `head` y `tail`, y se recorre siguiendo `next` hasta llegar a `null`. No hay ningún arreglo interno: la estructura es una lista enlazada genuina.
- "Avanzar la orden" significa mover un puntero de nodo `active` de un nodo al siguiente, marcando como `done` los que ya se completaron.
- Insertar o eliminar un paso son operaciones de lista enlazada clásicas: reconectar referencias `next` sin mover datos.

### Flujo inicial

1. Solicitar pedido — Cliente
2. Recoger pedido — Mozo
3. Elaborar pedido — Cocina
4. Servir pedido — Mozo
5. Solicitar cuenta — Cliente
6. Pedir cuenta — Mozo
7. Recibir pedido — Caja
8. Esperar — Caja
9. Calcular total — Caja
10. Pagar pedido — Cliente

## Estructura de carpetas

```
RestauranteListas/
├── index.html
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── models/
    │   ├── OrderStep.ts          # el nodo de la lista
    │   └── OrderProcessList.ts   # la lista enlazada simple
    ├── data/
    │   └── restaurantFlow.ts     # arma el flujo inicial con append()
    ├── ui/
    │   └── renderer.ts           # lee la lista y pinta el DOM (no la modifica)
    ├── style.css
    └── main.ts                   # punto de entrada: conecta lista + UI
```

`src/models` es código headless: no importa nada del DOM y puede probarse o usarse por consola sin la interfaz web. `renderer.ts` solo lee la lista (`toArray()`, `current()`) para dibujar; toda mutación de estado pasa por los métodos de `OrderProcessList` (`advance`, `insertAfter`, `remove`), nunca tocando el DOM como fuente de verdad.

## API de `OrderProcessList`

- `append(task, role)`: agrega un nodo al final en O(1) usando `tail`.
- `advance()`: activa el `head` si no hay ningún nodo activo; si ya hay uno, lo marca `done` y activa el siguiente. Devuelve el nuevo nodo activo o `null` si la orden terminó.
- `current()`: devuelve el nodo con `status === "active"`.
- `insertAfter(targetTask, task, role)`: inserta un nodo nuevo justo después del nodo cuyo `task` coincide, reconectando `next`.
- `remove(task)`: desenlaza el nodo cuyo `task` coincide, reconectando el nodo anterior con el siguiente.
- `find(task)`: busca un nodo por su `task`.
- `toArray()`: recorre la lista desde `head` siguiendo `next` y devuelve los nodos en orden.
- `size`: cantidad de nodos actuales.

## Cómo correrlo

```bash
npm install
npm run dev
```

Esto abre la app en `http://localhost:5173` (o el puerto que indique Vite en la terminal).

Para generar el build de producción:

```bash
npm run build
```
