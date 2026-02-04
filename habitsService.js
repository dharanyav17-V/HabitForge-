export const getHabits = async () => {
  return [
    { id: 1, name: 'Drink Water', streak: 5 },
    { id: 2, name: 'Read Book', streak: 2},
    { id: 3, name: 'Exercise', streak: 3 }
  ];
};

export const getUser = async () => {
  return {
    name: 'Demo User',
    xp: 50,
    level: 2,
    isPremium: false
  };
};
