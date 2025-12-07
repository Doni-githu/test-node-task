import { Document } from "mongoose";

export interface IUser extends Document {
    fio: string;
    birth_date: Date;
    email: string;
    password: string;
    role: "admin" | "user";
    status: "activated" | "banned";
}

