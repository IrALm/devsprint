import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sprintRoutes from './routes/sprint.routes';
import ticketRoutes from './routes/ticket.routes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/sprints', sprintRoutes);
app.use('/api/tickets', ticketRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 DevSprint API running on http://localhost:${PORT}`);
});

export default app;
