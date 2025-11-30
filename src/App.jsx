import React from 'react';

import StudentList from './components/StudentList.jsx';
import TaskManager from './components/TaskManager.jsx';
import GreetingMessage from './components/GreetingMessage.jsx';
import NumberFilter from './components/NumberFilter.jsx';

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <h1>⭐ React Mini Projects: List & Conditional Rendering</h1>
      <hr />

      {/* --- Mini Project 1: Student List --- */}
      <h2>1. Student List (Conditional Styling)</h2>
      <StudentList />
      <hr />

      {/* --- Mini Project 2: Task Manager --- */}
      <h2>2. Task Manager (State Management)</h2>
      <TaskManager />
      <hr />

      {/* --- Mini Project 3: Greeting Message --- */}
      <h2>3. Greeting Message (Multiple Returns)</h2>
      <GreetingMessage />
      <hr />

      {/* --- Mini Project 4: Number Filter --- */}
      <h2>4. Number Filter (Filter Array & Style)</h2>
      <NumberFilter />
      <hr />
    </div>
  );
}