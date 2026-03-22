import { Router } from 'express';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PostgresUserRepository } from './auth.repository';
import { loginLimiter } from '../../core/middlewares/rateLimiter';

const router = Router();
const userRepository = new PostgresUserRepository();
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

// Chèn loginLimiter vào giữa
router.post('/login', loginLimiter, authController.login);

export default router;