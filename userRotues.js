import express from 'express';
const router = express.Router();

const DEMO_USER = {
  _id: "000000000000000000000001",
  name: "Demo User",
  xp: 50,
  level: 2,
  isPremium: false
};

router.get('/me', (req,res) => {
  res.json(DEMO_USER);
});

export default router;