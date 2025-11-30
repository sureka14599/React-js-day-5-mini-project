import React, { useState } from 'react';

function TaskManager() {
  const initialTasks = [
    { id: 1, text: "Finish React project", isCompleted: false },
    { id: 2, text: "Buy groceries", isCompleted: true },
    { id: 3, text: "Schedule meeting", isCompleted: false },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  const handleToggle = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  return (
    <div>
      <h3>📝 Task Manager</h3>
      <ul>
        {tasks.map(task => (
          <li 
            key={task.id} 
            style={{ 
              listStyleType: 'none',
              padding: '8px 0',
              textDecoration: task.isCompleted ? 'line-through' : 'none',
              color: task.isCompleted ? 'gray' : 'black',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={() => handleToggle(task.id)} 
              style={{ marginRight: '10px' }}
            />
            {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
