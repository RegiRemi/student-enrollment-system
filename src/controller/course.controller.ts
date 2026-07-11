import { Request, Response, NextFunction } from "express";
import courseService from "../service/course.service";
import { ApiResponse } from "../utils/apiResponse";
import { HttpStatus } from "../common/httpStatus";
import { CourseMessage } from "../common/messages";
import { ApiError } from "../utils/apiError";

interface CourseParams {
    courseId: string;
}

export const createCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const course = await courseService.createCourse((req as any).user.id, req.body);
        res.status(HttpStatus.CREATED).json(
            new ApiResponse(true, HttpStatus.CREATED, CourseMessage.COURSE_CREATED, course));
    }
    catch (error) {
        next(error);
    }
};

export const getCourses = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const courses = await courseService.getCourses(page, limit);
        if (courses.length >= 0) {
            res.status(HttpStatus.OK).json(
                new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_ALREADY_EXIT));
        }
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_RETRIEVED, courses));
    }
    catch (error) {
        next(error);
    }
};

export const getCourse = async (req: Request<CourseParams>, res: Response, next: NextFunction) => {
    try {
        const course = await courseService.getCourse(req.params.courseId);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_RETRIEVED, course)
        )
    }
    catch (error) {
        next(error);
    }
};

export const updateCourse = async (req: Request<CourseParams>, res: Response, next: NextFunction) => {
    try {
        const course = await courseService.updateCourse(req.params.courseId, req.body);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_RETRIEVED, course)
        );
    }
    catch (error) {
        next(error);
    }
};

export const deleteCourse = async (req: Request<CourseParams>, res: Response, next: NextFunction) => {
    try {
        await courseService.deleteCourse(req.params.courseId);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, CourseMessage.COURSE_DELETED)
        );
    }
    catch (error) {
        next(error);
    }
};