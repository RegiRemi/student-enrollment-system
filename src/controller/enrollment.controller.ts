import { Request, Response, NextFunction } from "express";
import enrollmentService from "../service/enrollment.service";
import { ApiResponse } from "../utils/apiResponse";
import { HttpStatus } from "../common/httpStatus";
import { CourseMessage, EntrollmentMessage, StudentMessages } from "../common/messages";

interface CourseParams {
    courseId: string;
}

export const enrollCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const enrollment = await enrollmentService.enroll((req as any).user.id, req.body.courseId);
        res.status(HttpStatus.CREATED).json(
            new ApiResponse(true, HttpStatus.CREATED, EntrollmentMessage.ENTROLLMENT_SUCCESS, enrollment)
        );
    } catch (error) {
        next(error);
    }
};

export const withdrawCourse = async (req: Request<CourseParams>, res: Response, next: NextFunction) => {
    try {
        const result = await enrollmentService.withdraw((req as any).user.id, req.params.courseId);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_WITHDRAWAL, result)
        );
    } catch (error) {
        next(error);
    }
};


export const getStudentCourses = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const courses = await enrollmentService.getStudentCourses((req as any).user.id);
        if (courses.length == 0) {
            res.status(HttpStatus.OK).json(
                new ApiResponse(true, HttpStatus.OK, EntrollmentMessage.COURSE_NOT_ENTROLLED , courses))
        }
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_COURSE_RETRIEVED, courses)
        );
    } catch (error) {
        next(error);
    }
};


export const getCourseStudents = async (req: Request<CourseParams>, res: Response, next: NextFunction) => {
    try {
        const students = await enrollmentService.getCourseStudents(req.params.courseId);
        if (students.length == 0) {
            res.status(HttpStatus.OK).json(
                new ApiResponse(true, HttpStatus.OK, EntrollmentMessage.COURSE_NOT_ENTROLLED , students))
        }
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, StudentMessages.STUDENT_COURSE_RETRIEVED, students)
        );
    } catch (error) {
        next(error);
    }
};