import {Router} from "express"
import { auth, canAccessUser, isAdmin } from "../middlewares/auth.ts";
import User from "../models/user.ts";

const router = Router()
router.get("/all", auth, isAdmin, async (req, res) => {
    const users = await User.find().select("-password");
    return res.json(users);
});

router.get("/:id", auth, canAccessUser,async(req, res) => {
    const user = await User.findById(req.user?.id).select("-password -_id")
    return res.status(200).json(user)
})

export default router