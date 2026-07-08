import { Request, Response, NextFunction } from "express";
import studentService from "../service/student.service";
import { ApiResponse } from "../utils/apiResponse";
import { HttpStatus } from "../common/httpStatus";
import { StudentMessages } from "../common/messages";

export const getStudentProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const student = await studentService.getStudentProfile((req as any).user.id) ;
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_RETRIEVED_SUCCESS, student)
        );
    }
    catch (error) {
        next(error);
    }
};

export const getStudentById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const student = await studentService.getStudentById((req as any).user.id) ;
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_RETRIEVED_SUCCESS, student)
        );
    }
    catch (error) {
        next(error);
    }
};