'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/SupabaseClient';

type Task = {
  id: string;
  title: string;
  created_at: string;
  completed: boolean;
};

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('pending');

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setTasks(data);
  }

  async function addTask() {
    if (!newTask.trim()) return;
    await supabase.from('tasks').insert([{ title: newTask }]);
    setNewTask('');
    fetchTasks();
  }

  async function deleteTask(id: string) {
    await supabase.from('tasks').delete().eq('id', id);
    fetchTasks();
  }

  async function toggleTask(id: string, currentStatus: boolean) {
    await supabase
      .from('tasks')
      .update({ completed: !currentStatus })
      .eq('id', id);
    fetchTasks();
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-5 rounded shadow-lg">
      <h1 className="text-2xl font-bold mb-5 text-center text-shadow-blue-950 text-zinc-800">Lista de Tareas</h1>

      {/* Input + botón */}
      <div className="flex mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nueva tarea..."
          className="border p-2 flex-1 rounded-l text-zinc-700"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          Agregar
        </button>
      </div>

      {/* Filtros */}
      <div className="flex justify-center gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded cursor-pointer ${filter === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-400'}`}
        >
          Todas
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-3 py-1 rounded cursor-pointer ${filter === 'pending' ? 'bg-gray-800 text-white' : 'bg-gray-400'}`}
        >
          Pendientes
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 rounded cursor-pointer ${filter === 'completed' ? 'bg-gray-800 text-white' : 'bg-gray-400'}`}
        >
          Completadas
        </button>
      </div>

      {/* Lista de tareas */}
      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded text-zinc-900" 
          >
            <span
              className={task.completed ? 'line-through text-gray-500' : ''}
            >
              {task.title}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => toggleTask(task.id, task.completed)}
                className={`px-2 py-1 rounded text-white ${
                  task.completed ? 'bg-yellow-500' : 'bg-green-500'
                }`}
              >
                {task.completed ? 'Desmarcar' : 'Completar'}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700"
              >
                ✖
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
