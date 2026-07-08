import { Request, Response, NextFunction } from "express";
import studentService from "../service/student.service";
import { ApiResponse } from "../utils/apiResponse";
import { HttpStatus } from "../common/httpStatus";
import { StudentMessages } from "../common/messages";

interface StudentParams {
    studentId: string;
}

export const getStudentProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const student = await studentService.getStudentProfile((req as any).user.id);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_RETRIEVED_SUCCESS, student)
        );
    }
    catch (error) {
        next(error);
    }
};

export const getStudentById = async (req: Request<StudentParams>, res: Response, next: NextFunction) => {
    try {
        const student = await studentService.getStudentById(req.params.studentId);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_RETRIEVED_SUCCESS, student)
        );
    }
    catch (error) {
        next(error);
    }
};


export const getStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const students = await studentService.getStudents(page, limit);

        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_RETRIEVED, students)
        );

    } catch (error) {
        next(error);
    }

}