import { Request, Response, NextFunction } from 'express';
import { redisClient } from '../database/redis';

export const checkCache = (keyPrefix: string) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            // Tạo key duy nhất dựa trên URL (ví dụ: glasseye_products:/api/products)
            const key = `${keyPrefix}:${req.originalUrl}`;
            
            const cachedData = await redisClient.get(key);
            if (cachedData) {
                // Nếu có cache, trả về luôn, không cần chạy vào Controller nữa
                res.status(200).json(JSON.parse(cachedData));
                return;
            }
            // Nếu không có, gán key vào req để tí nữa Controller biết đường lưu lại
            res.locals.cacheKey = key;
            next();
        } catch (error) {
            console.error('Redis Cache Error:', error);
            next();
        }
    };
};