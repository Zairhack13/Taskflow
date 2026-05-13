const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Base de datos en memoria
let tareas = [
  { id: 1, titulo: "Aprender Node", categoria: "estudio", completada: false },
  { id: 2, titulo: "Hacer TaskFlow", categoria: "proyecto", completada: true }
];


// ✅ GET /api/tareas (con filtro por categoría)
app.get('/api/tareas', (req, res) => {
  const { categoria } = req.query;

  if (categoria) {
    const filtradas = tareas.filter(t => t.categoria === categoria);
    return res.json(filtradas);
  }

  res.json(tareas);
});


// ✅ GET /api/tareas/:id (obtener una)
app.get('/api/tareas/:id', (req, res) => {
  const tarea = tareas.find(t => t.id == req.params.id);

  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  res.json(tarea);
});


// ✅ POST /api/tareas (crear nueva)
app.post('/api/tareas', (req, res) => {
  const { titulo, categoria } = req.body;

  if (!titulo) {
    return res.status(400).json({ error: "El título es obligatorio" });
  }

  const nueva = {
    id: Date.now(),
    titulo,
    categoria: categoria || "general",
    completada: false
  };

  tareas.push(nueva);
  res.status(201).json(nueva);
});


// ✅ PUT /api/tareas/:id (editar completa)
app.put('/api/tareas/:id', (req, res) => {
  const { titulo, categoria, completada } = req.body;

  const tarea = tareas.find(t => t.id == req.params.id);

  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  tarea.titulo = titulo ?? tarea.titulo;
  tarea.categoria = categoria ?? tarea.categoria;
  tarea.completada = completada ?? tarea.completada;

  res.json(tarea);
});


// ✅ PATCH /api/tareas/:id/toggle (cambiar estado)
app.patch('/api/tareas/:id/toggle', (req, res) => {
  const tarea = tareas.find(t => t.id == req.params.id);

  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  tarea.completada = !tarea.completada;

  res.json(tarea);
});


// ✅ DELETE /api/tareas/:id (eliminar)
app.delete('/api/tareas/:id', (req, res) => {
  const existe = tareas.some(t => t.id == req.params.id);

  if (!existe) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  tareas = tareas.filter(t => t.id != req.params.id);

  res.json({ mensaje: "Tarea eliminada" });
});


// 🚀 Servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});