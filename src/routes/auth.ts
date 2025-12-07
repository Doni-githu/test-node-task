import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/user.ts"
import { auth, canAccessUser } from "../middlewares/auth.ts"
import { createUserSchema, type CreateUserInput } from "../validation/user.validatation.ts"
import { validateBody } from "../middlewares/validate.ts"
const router = Router()


router.post("/register", validateBody(createUserSchema as any), async (req, res) => {
    const data = req.body as CreateUserInput

    const hasEmail = await User.findOne({ email: data.email })
    if (hasEmail) {
        return res.status(400).json({ message: "Email has already taken" })
    }

    const hashed = await bcrypt.hash(data.password, 12)
    const user = await User.create({
        ...data,
        password: hashed
    })

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: "7d" }
    );

    const userPublic = { id: user.id, fio: user.fio, email: data.email, role: data.role, status: data.status }

    return res.status(201).json({ token, userPublic })
})

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: "7d" }
    );
    const userPublic = { id: user.id, fio: user.fio, email: user.email, role: user.role, status: user.status }

    return res.json({ token, userPublic });
});


router.patch("/:id/block", auth, canAccessUser, async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { status: "banned" },
        { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "Not found" });

    return res.json({ message: "User banned", user });
});



export default router