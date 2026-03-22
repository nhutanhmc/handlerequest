import express, { Application } from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes';
import { globalLimiter } from './core/middlewares/rateLimiter';
const app: Application = express();

app.use(cors());
app.use(express.json()); // Middleware parse JSON body
app.use(globalLimiter);
// Đăng ký các API endpoints
app.use('/api/auth', authRoutes);

export default app;