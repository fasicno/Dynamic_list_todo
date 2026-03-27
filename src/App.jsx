import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  // Initialize state with hooks. Try loading from localStorage if possible.
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('dynamic_tasks');
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
    } catch (e) {
      console.error("Failed to load tasks from local storage", e);
    }
    return [];
  });

  // Save to local storage whenever tasks change
  useEffect(() => {
    localStorage.setItem('dynamic_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      text: text
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="header-title">Dynamic List</h1>
      <TaskInput onAddTask={addTask} />
      <TaskList tasks={tasks} onDeleteTask={deleteTask} />
    </div>
  );
}

export default App;
