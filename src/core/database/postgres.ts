import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// Hàm khởi tạo bảng User test
export const initDB = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL
        );
        -- Insert dữ liệu mẫu (mật khẩu đang để raw cho dễ test, thực tế phải hash bằng bcrypt)
        INSERT INTO users (email, password) VALUES ('test@gmail.com', '123456') ON CONFLICT DO NOTHING;
    `);
};