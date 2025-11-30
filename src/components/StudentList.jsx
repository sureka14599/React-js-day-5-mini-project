import React from 'react';

function StudentList() {
  const students = [
    { id: 1, name: "Arun", score: 65 },
    { id: 2, name: "Deepa", score: 48 },
    { id: 3, name: "Kumar", score: 92 },
    { id: 4, name: "Latha", score: 33 },
    { id: 5, name: "Manoj", score: 55 },
  ];

  return (
    <div>
      <h3>📊 Student Scores</h3>
      <ul>
        {students.map(student => (
          <li 
            key={student.id} 
            style={{ 
              color: student.score > 50 ? 'darkblue' : 'black',
              fontWeight: student.score > 50 ? 'bold' : 'normal',
              listStyleType: 'none',
              padding: '5px 0'
            }}
          >
            {student.name}: {student.score} {student.score > 50 && ' 🎉'} {/* Optional: Add a conditional emoji */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;