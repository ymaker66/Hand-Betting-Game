import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './db/schema.js';
import leaderboardRouter from './routes/leaderboard.js';
import historyRouter from './routes/history.js';
import predictionRouter from './routes/prediction.js';

const app = express();
app.use(cors());
app.use(express.json());

initializeDatabase();

app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/history', historyRouter);
app.use('/api/prediction-data', predictionRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});