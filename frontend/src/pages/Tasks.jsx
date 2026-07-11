// src/pages/Tasks.jsx
// Purpose: The main page where users create, view, search, edit, complete,
// and delete their tasks. This is the heart of the CRUD feature.

import { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  // useCallback so this function isn't recreated on every render
  // (useful since it's a dependency of useEffect below).
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axiosInstance.get('/tasks', {
        params: search ? { search } : {},
      });
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [search]);

  // Debounce: wait 400ms after user stops typing before calling API.
  // This avoids firing a network request on every single keystroke.
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchTasks();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        const { data } = await axiosInstance.put(`/tasks/${editingTask._id}`, formData);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
        setEditingTask(null);
      } else {
        const { data } = await axiosInstance.post('/tasks', formData);
        setTasks((prev) => [data, ...prev]);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const { data } = await axiosInstance.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (error) {
      alert('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      alert('Failed to delete task');
    }
  };

  return (
    <div className="tasks-page">
      <h2>My Tasks</h2>

      <input
        type="text"
        className="search-input"
        placeholder="Search tasks by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TaskForm
        onSubmit={handleCreateOrUpdate}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="empty-state">No tasks found. Add one above!</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
