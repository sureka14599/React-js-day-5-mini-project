import React from 'react';

function GreetingMessage() {
  const hour = new Date().getHours();


  if (hour < 12) {
    return (
      <h3 style={{ color: '#0056b3' }}>
        Good Morning! ☕ Time for a productive day.
      </h3>
    );
  } 
  
  if (hour < 18) {
    return (
      <h3 style={{ color: '#ffc107' }}>
        Good Afternoon! 🌞 Hope you're having a great day.
      </h3>
    );
  } 
  
  return (
    <h3 style={{ color: '#6f42c1' }}>
      Good Evening! 🌙 Time to relax and unwind.
    </h3>
  );
}

export default GreetingMessage;