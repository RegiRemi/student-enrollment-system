import jwt from 'jsonwebtoken'
import log from '../utils/logger'
import { UserDocument } from "../common/user";
import { env } from '../config/env.config';
import { ApiError } from './apiError';
import { HttpStatus } from '../common/httpStatus';
import { AuthMessages } from '../common/messages';

export const generateToken = (user: UserDocument) => {
    if (!user) {
        throw new ApiError(  HttpStatus.NOT_FOUND, AuthMessages.USER_NOT_FOUND);
    }
    return jwt.sign(
        { id: user._id, role: user.role },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN! }
    )
}