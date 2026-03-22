import app from './app';
import { initDB } from './core/database/postgres';
import { initRedis } from './core/database/redis';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await initDB();
        await initRedis();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
    }
};

startServer();