import { Schema, model } from "mongoose"
import type { IUser } from "../interfaces/index.js"

const UserSchema = new Schema<IUser>({
    fio: { type: Schema.Types.String, required: true },
    birth_date: { type: Schema.Types.Date, required: true },
    email: { type: Schema.Types.String, required: true, unique: true },
    password: { type: Schema.Types.String, required: true },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user",
    },
    status: {
        type: String,
        enum: ["activated", "banned"],
        default: "activated",
    },
})

const User = model("User", UserSchema)
export default User