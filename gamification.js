export function calculateStreak(lastDate, today, currentStreak) {
  if(!lastDate) return 1;
  const diff = (today - lastDate) / (1000*60*60*24);
  if(diff === 1) return currentStreak + 1;
  if(diff > 1) return 1;
  return currentStreak;
}

export function calculateLevel(xp) {
  return Math.floor(Math.sqrt(xp)/5)+1;
}
