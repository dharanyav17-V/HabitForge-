import express from 'express';
import cors from 'cors';
import habitRoutes from './routes/habitRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/habits', habitRoutes);
app.use('/api/users', userRoutes);

app.listen(5000, ()=> console.log('Demo backend running on port 5000'));
