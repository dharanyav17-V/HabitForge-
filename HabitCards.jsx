import React from 'react';

const HabitCard = ({ habit }) => {
  return (
    <div className="p-4 border rounded shadow m-2">
      <h2 className="text-xl">{habit.icon} {habit.name}</h2>
      <p>Streak: {habit.streak}</p>
    </div>
  );
};

export default HabitCard