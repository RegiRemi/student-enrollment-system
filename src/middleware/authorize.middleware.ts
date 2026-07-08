import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { AuthMessages } from "../common/messages";

export const authorize = (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => {

        const user = (req as any).user;
        if (!user) {
            throw new ApiError(HttpStatus.UNAUTHORIZED, AuthMessages.AUTHENDICATION_REQUIED);
        }

        if (!roles.includes(user.role)) {
            throw new ApiError(HttpStatus.FORBIDDEN, AuthMessages.NOT_AUTHORIZED);
        }
        next();
    };