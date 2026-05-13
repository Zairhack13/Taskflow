const API = '/api/tareas';

const lista = document.getElementById('listaTareas');
const form = document.getElementById('formTarea');
const inputTitulo = document.getElementById('titulo');
const selectCategoria = document.getElementById('categoria');

let filtroActual = 'todas';

/* =========================
   FETCH - OBTENER TAREAS
========================= */
async function obtenerTareas() {
  try {
    let url = API;

    if (filtroActual !== 'todas') {
      url += `?categoria=${filtroActual}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    renderTareas(data);

  } catch (error) {
    console.error('Error al obtener tareas:', error);
  }
}

/* =========================
   RENDER
========================= */
function renderTareas(tareas) {
  lista.innerHTML = '';

  tareas.forEach(t => {
    const li = document.createElement('li');

    li.innerHTML = `
      <span style="text-decoration: ${t.completada ? 'line-through' : 'none'}">
        ${t.titulo} (${t.categoria})
      </span>

      <div>
        <button onclick="toggleTarea(${t.id})">✔️</button>
        <button onclick="eliminarTarea(${t.id})">❌</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

/* =========================
   CREAR TAREA
========================= */
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const titulo = inputTitulo.value.trim();
  const categoria = selectCategoria.value;

  // VALIDACIÓN
  if (titulo.length < 3) {
    alert('El título debe tener al menos 3 caracteres');
    return;
  }

  if (!categoria) {
    alert('Selecciona una categoría');
    return;
  }

  try {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, categoria })
    });

    form.reset();
    obtenerTareas();

  } catch (error) {
    console.error('Error al crear tarea:', error);
  }
});

/* =========================
   TOGGLE
========================= */
async function toggleTarea(id) {
  try {
    await fetch(`${API}/${id}/toggle`, {
      method: 'PATCH'
    });

    obtenerTareas();

  } catch (error) {
    console.error('Error al cambiar estado:', error);
  }
}

/* =========================
   ELIMINAR
========================= */
async function eliminarTarea(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: 'DELETE'
    });

    obtenerTareas();

  } catch (error) {
    console.error('Error al eliminar:', error);
  }
}

/* =========================
   FILTROS
========================= */
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    filtroActual = btn.dataset.filtro;
    obtenerTareas();
  });
});

/* =========================
   INIT
========================= */
obtenerTareas();