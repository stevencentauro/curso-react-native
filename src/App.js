import { useState } from 'react';
import './App.css';

function App() {
  // Estado para manejar las tareas
  const [tareas, setTareas] = useState([]);
  
  // Estado para el texto que se está escribiendo
  const [nuevaTarea, setNuevaTarea] = useState('');

  // Función para marcar/desmarcar una tarea
  const cambiarEstadoTarea = (id) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  // Función para agregar una nueva tarea
  const agregarTarea = () => {
    if (nuevaTarea.trim() !== '') {
      const nuevaId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
      setTareas([...tareas, { id: nuevaId, texto: nuevaTarea, completada: false }]);
      setNuevaTarea(''); // Limpiar el campo de texto
    }
  };

  // Función para eliminar una tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  return (
    <div className="App">
      <h1>Mi Lista de Tareas</h1>
      
      {/* Sección para agregar nuevas tareas */}
      <div>
        <input 
          type="text" 
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una nueva tarea..."
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>
      
      {/* Lista de tareas */}
      <ul>
        {tareas.map(tarea => (
          <li key={tarea.id}>
            <input 
              type="checkbox" 
              checked={tarea.completada}
              onChange={() => cambiarEstadoTarea(tarea.id)}
            />
            <span style={{ textDecoration: tarea.completada ? 'line-through' : 'none' }}>
              {tarea.texto}
            </span>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
