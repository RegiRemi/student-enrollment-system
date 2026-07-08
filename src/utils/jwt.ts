import jwt from 'jsonwebtoken'
import log from '../utils/logger'
import { UserDocument } from "../common/user";
import { env } from '../config/env.config';
import { ApiError } from './apiError';
import { HttpStatus } from '../common/httpStatus';

export const generateToken = (user: UserDocument) => {
    if (!user) {
        log.warn("Can't generate token. User not found");
        throw new ApiError(
            HttpStatus.NOT_FOUND,
            "User not found"
        );
    }
    return jwt.sign(
        { id: user._id, role: user.role },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN! }
    )
}