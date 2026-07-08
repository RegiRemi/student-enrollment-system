import { Request, Response, NextFunction } from "express";
import log from "../utils/logger";
import { HttpStatus } from "../common/httpStatus";
import { AuthService } from "../service/auth.service";
import { ApiResponse } from "../utils/apiResponse";
import { AuthMessages } from "../common/messages";

const authService = new AuthService()

export const userRegister = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.userRegisterService(req.body);
        res.status(HttpStatus.CREATED).json(
            new ApiResponse(true, HttpStatus.CREATED, AuthMessages.REGISTER_SUCCESS, result)
        );

    } catch (error) {
        next(error);
    }
};


export const userlogin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const result = await authService.userLoginService(email, password);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.CREATED, AuthMessages.LOGIN_SUCCESS, result)
        );

    } catch (error) {
        log.error({ message: "Login controller error", error: (error as Error).message });
        next(error);
    }
};