import React from 'react';

function NumberFilter() {
  const allNumbers = [1, 2, 9, 14, 5, 22, 7, 30, 11, 4];

  const evenNumbers = allNumbers.filter(num => num % 2 === 0);

  return (
    <div>
      <h3>🔢 Even Number Filter</h3>
      <p>Original List: {allNumbers.join(', ')}</p>
      <ul>
        {/* 2. Map over the filtered array */}
        {evenNumbers.map(num => (
          <li 
            key={num} 
            style={{ 
              color: 'darkgreen',
              fontWeight: 'bold',
              listStyleType: 'circle',
            }}
          >
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NumberFilter;