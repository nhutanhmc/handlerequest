import { IUserRepository } from './auth.interface';

export class AuthService {
    // Inject Repository thông qua constructor
    constructor(private userRepository: IUserRepository) {}

    async login(email: string, password: string) {
        if (!email || !password) throw new Error('Email and password are required');

        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new Error('User not found');

        // Note: Trong thực tế bạn cần dùng bcrypt.compare(password, user.password)
        if (user.password !== password) {
            throw new Error('Invalid credentials');
        }

        // Tạo JWT Token ở đây (Làm mock trả về text cho ví dụ)
        return { message: 'Login successful', userId: user.id, email: user.email };
    }
}