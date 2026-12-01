# FB Game Store

## Evolución: Pre-Entrega 6 a Pre-Entrega 7

FB Game Store es "mi tienda", y esto forma parte de un simulador de stock de una tienda de videojuegos y tecnología, desarrollado con JavaScript.

En la Pre-Entrega 6 el proyecto funcionaba mediante la consola, utilizando `prompt()`, `alert()` y `console.log()`.

En la Pre-Entrega 7 cambia el simulador, para incorporar una interfaz gráfica mediante HTML, CSS y JavaScript, utilizando manipulación del DOM y eventos.

### Principales cambios

- Reemplacé el menú de consola por botones y campos de entrada.
- Incorporé el renderizado dinámico de productos.
- Adapté las funciones de compra, búsqueda y filtrado.
- Agregué la posibilidad de incorporar y eliminar productos.
- Reemplacé los mensajes de consola por mensajes en pantalla.
- Incorporé la actualización automática del stock y del valor del inventario.

### ¿Por qué realicé estos cambios?

1. **Interfaz gráfica:** reemplacé `prompt()` y `alert()` por elementos HTML para que las operaciones se realicen directamente desde la página.

2. **Renderizado dinámico:** utilicé `forEach()` e `innerHTML` para mostrar los productos del array y actualizar su información.

3. **Método vender():** lo adapté para que devuelva `true` o `false`, permitiendo que la interfaz muestre el resultado de cada operación.

4. **Compras y búsquedas:** intente conservar la lógica original, pero adapté la interacción para trabajar con botones e inputs. La búsqueda por nombre ahora permite coincidencias parciales.

6. **Limpieza del código:** eliminé dos productos que estaban declarados en la entrega anterior, pero que no formaban parte del array principal ni participaban del simulador. 

# Aclaraciones
Se que en la consigna pedia el desarrollo integro de lo que veniamos trabajando, pero me molestaba el codigo ahi, si es necesario lo vuelvo a agregar. 

El css no lo hice mobile first ni utilize el framework de bootstrap, en la clase dijieron que lo podiamos usar, pero que no era obligatorio, me parecio mejor idea armarlo asi, tambien lo puedo modificar si es necesario.

