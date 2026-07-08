import jwt from 'jsonwebtoken'
import { NextFunction, Request, Response } from 'express';
import { HttpStatus } from '../common/httpStatus';
import { ApiError } from '../utils/apiError';
import { env} from '../config/env.config'
import { AuthRequest } from '../types/authRequest';


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, "Access denied. No token provided");
    }
    const token   = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token!, env.JWT_SECRET);
        (req as any).user  = decoded 
        next();
    } catch (error) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, "Invalid or expired token.");
    }
};

