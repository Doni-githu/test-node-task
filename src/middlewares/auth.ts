import type { Request, Response, NextFunction } from "express";
import jwt  from "jsonwebtoken";
const {TokenExpiredError} = jwt 

export interface JwtPayload {
    id: string;
    role: "admin" | "user"
}

export const auth = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "No token provided" })
    }
    const jwt_secret = process.env.JWT_SECRET
    try {
        const decoded = jwt.verify(token, jwt_secret!) as JwtPayload;
        req.user = decoded;
        return next();
    } catch(err){
        if (err instanceof TokenExpiredError) {
            return res.status(401).json({ message: "Token expired" });
        }

        return res.status(401).json({ message: "Invalid token" })
    }
}

export const isAdmin = (req:Request, res: Response, next: NextFunction) => {
    if(req.user?.role !== "admin"){
        return res.status(403).json({message: "Admin only"})
    }
    return next()
}

export const canAccessUser = (req:Request, res:Response, next:NextFunction) => {
    if(req.user?.role ==="admin" || req.user?.id === req.params.id){
        return next()
    }
    return res.status(403).json({message: "Forbidden"})
}