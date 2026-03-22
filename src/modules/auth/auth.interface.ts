export interface IUser {
    id?: number;
    email: string;
    password?: string;
}

export interface IUserRepository {
    findByEmail(email: string): Promise<IUser | null>;
}