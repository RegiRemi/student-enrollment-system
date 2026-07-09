import { Request, Response, NextFunction } from "express";;
import { ApiResponse } from "../utils/apiResponse";
import lectureService from "../service/lecture.service";
import { HttpStatus } from "../common/httpStatus";
import { LeactureMessages } from "../common/messages";



export const getMyProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lecturer = await lectureService.getMyProfile((req as any).user.id);
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, LeactureMessages.LECTURE_RETRIEVED_SUCCESS, lecturer)
        );
    }
    catch (error) {
        next(error);
    }
};


export const getCourses = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const courses = await lectureService.getTeachingCourses((req as any).user.id)
        res.status(HttpStatus.OK).json(
            new ApiResponse(true, HttpStatus.OK, LeactureMessages.LECTURE_COURSE_RETRIEVED, courses)
        );
    }
    catch (error) {
        next(error);
    }
};