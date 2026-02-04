import React, { useEffect, useState } from 'react';
import HabitCard from '../components/HabitCard';
import { getHabits, getUser } from '../services/habitService';

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [user, setUser] = useState({});

  useEffect(() => {
    getHabits().then(setHabits);
    getUser().then(setUser);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
      <XPBar xp={user.xp} level={user.level} />
      <div className="flex flex-wrap mt-4">
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;