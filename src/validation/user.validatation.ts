import { z } from "zod"

const RoleEnum = z.enum(["admin", "user"])
const StatusEnum = z.enum(["activated", "banned"])

export const createUserSchema = z.object({
    fio: z
        .string()
        .trim()
        .regex(
            /^[A-Za-zА-Яа-яЁё]+ [A-Za-zА-Яа-яЁё]+ [A-Za-zА-Яа-яЁё]+$/,
            "FIO must contain: Firstname Lastname Fathername (3 words)"
        ).min(5, "FIO too short")
        .max(20, "FIO too long"),
    birth_date: z.preprocess((val) => {
        if (typeof val === "string" || val instanceof Date) return new Date(val);
        return val
    }, z.date().max(new Date(), "birth_date must be in the past")),
    email: z.string().email("Invalid email"),
    password: z
        .string()
        .min(8, "Password must be 8+ characters")
        .max(128)
        .refine((p) => /[A-Z]/.test(p), "Password must contain at least one uppercase letter")
        .refine((p) =>  /[0-9]/.test(p), "Password must contain at least one number"),
    role: RoleEnum.optional().default("user"),
    status: StatusEnum.optional().default("activated")
})

export const updateUserSchema = createUserSchema.partial()


export const userPublicSchema = createUserSchema.omit({password: true})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateeUserInput = z.infer<typeof updateUserSchema>
export type UserPublic = z.infer<typeof userPublicSchema>