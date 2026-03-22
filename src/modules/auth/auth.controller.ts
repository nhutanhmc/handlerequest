import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
    constructor(private authService: AuthService) {}

    // Dùng arrow function để giữ đúng context 'this' khi gắn vào Express Router
    login = async (req: Request, res: Response): Promise<void> => {
        try {
            const { email, password } = req.body;
            const result = await this.authService.login(email, password);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(401).json({ error: error.message });
        }
    };
}