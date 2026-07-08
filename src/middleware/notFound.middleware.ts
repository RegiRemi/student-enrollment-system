
import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { CommonMessages } from "../common/messages";

export const notFoundHandler = (req: Request,res: Response, next: NextFunction): void => {
    next(
        new ApiError(
            HttpStatus.NOT_FOUND,
            `${CommonMessages.ROUTE_NOT_FOUND}: ${req.originalUrl}`
        )
    );
};