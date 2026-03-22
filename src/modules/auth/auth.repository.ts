import { pool } from '../../core/database/postgres';
import { IUserRepository, IUser } from './auth.interface';

export class PostgresUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<IUser | null> {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows[0] || null;
    }
}