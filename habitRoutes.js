import express from 'express';
const router = express.Router();
const DEMO_HABITS = [
  { id: 1, name: 'Drink Water', streak: 5},
  { id: 2, name: 'Read Book', streak: 2},
  { id: 3, name: 'Exercise', streak: 3 }
];

router.get('/', (req,res)=>{
  res.json(DEMO_HABITS);
});

router.post('/:id/checkin', (req,res)=>{

  res.json({ message: 'Check-in recorded (demo)', habit: DEMO_HABITS[0] });
});

export default router;
