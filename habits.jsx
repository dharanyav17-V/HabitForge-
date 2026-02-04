import React from 'react';
import HabitCard from '../components/HabitCard';
import { getHabits } from '../services/habitService';

const Habits = () => {
  const habits = [
    { id: 1, name: 'Drink Water', streak: 5 },
    { id: 2, name: 'Read Book', streak: 2 },
    { id: 3, name: 'Exercise', streak: 3}
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Your Habits</h1>
      <div className="flex flex-wrap mt-4">
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
};

export default Habits;

import express from 'express';
const router = express.Router();
