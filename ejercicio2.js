// Por Jaime Merino
// 2. Una biblioteca maneja información de sus libros:
// Información (titulo, autor, genero)
// Disponibilidad (copias, prestados, ubicacion)
// Registro (fechaPublicacion, fecha Ingreso, utlimaRevision)
// 1. Crear el objeto libro
const libro = {
  informacion: {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    genero: "Realismo mágico"
  },
  disponibilidad: {
    copias: 20,
    prestados: 7,
    ubicacion: "Biblioteca BINAES, Estantería Nivel 2, B3-47871"
  },
  registro: {
    fechaPublicacion: "1967-05-30",
    fechaIngreso: "2024-11-12",
    ultimaRevision: "2025-06-01"
  }
}

// 2. Mostrar la información del autor
console.log("Autor:", libro.informacion.autor)

// 3. Calcular cuántos ejemplares disponibles quedan
const disponibles = libro.disponibilidad.copias - libro.disponibilidad.prestados
console.log("Ejemplares disponibles:", disponibles)

// 4. Actualizar la ultimaRevision con la fecha actual
libro.registro.ultimaRevision = new Date().toISOString().split("T")[0]

// 5. Cambiar el género del libro
libro.informacion.genero = "Novela histórica"

// 6. Extraer titulo y ubicacion en variables
const { titulo } = libro.informacion
const { ubicacion } = libro.disponibilidad
console.log("Título:", titulo)
console.log("Ubicación:", ubicacion)

// 7. Mostrar el objeto actualizado
console.log("Libro actualizado:", libro)