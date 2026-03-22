import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { redisClient } from '../database/redis';

// Giới hạn chung cho toàn bộ API (ví dụ: 100 request / 1 phút)
export const globalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 phút
    max: 100, // Tối đa 100 request từ 1 IP
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
        // ts-expect-error - Kiểu dữ liệu của thư viện có thể hơi lệch xíu với redis v4, dùng ts-expect-error để bỏ qua cảnh báo
        sendCommand: (...args: string[]) => redisClient.sendCommand(args),
    }),
    message: { error: 'Too many requests from this IP, please try again after a minute' }
});

// Giới hạn gắt gao hơn cho API Login (ví dụ: chống brute-force dò mật khẩu, 5 lần / 15 phút)
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 5, 
    store: new RedisStore({
        // ts-expect-error
        sendCommand: (...args: string[]) => redisClient.sendCommand(args),
    }),
    message: { error: 'Too many login attempts, please try again after 15 minutes' }
});