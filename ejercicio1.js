// Por Jaime Merino
//1. Una tienda online gestiona la información de sus productos. Cada producto debe tener:
// Detalles (nombre, precio, categoria), inventario (stock, proveedor, ubicación)
// Historial (fechaIngreso, ultimaVenta, ventasTotales)
// Creación de objeto producto
const producto = {
  detalles: {
    nombre: "Auriculares Bluetooth",
    precio: 79.99,
    categoria: "Audio"
  },
  inventario: {
    stock: 120,
    proveedor: "Mundo Digital San Miguel",
    ubicacion: "Centro"
  },
  historial: {
    fechaIngreso: "2025-09-01",
    ultimaVenta: "2025-09-14",
    ventasTotales: 350
  }
}

// Mostrar únicamente los detalles
console.log(producto.detalles)

// Aumentar el stock en 50 unidades
producto.inventario.stock += 50

// Cambiar la categoría a "Electrónica"
producto.detalles.categoria = "Electrónica"

// Extraer el nombre y precio en variables separadas
const { nombre, precio } = producto.detalles
console.log("Nombre:", nombre)
console.log("Precio:", precio)

// Mostrar el objeto actualizado
console.log(producto)