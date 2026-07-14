import lecturerRepository from "../reporsitory/lecture.reporsitory";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { LeactureMessages } from "../common/messages";
import courseRepository from "../reporsitory/course.repository";


class LecturerService {

    async getMyProfile(userId: string) {
        const lecturer = await lecturerRepository.findByUserId(userId);
        if (!lecturer) {
            throw new ApiError(HttpStatus.NOT_FOUND, LeactureMessages.LECTURE_PROFILE_NOT_FOUND);
        }
        return lecturer;
    }


    async getTeachingCourses(userId: string) {
        const lecturer = await lecturerRepository.findByUserId(userId);
        if (!lecturer) {
            throw new ApiError(HttpStatus.NOT_FOUND, LeactureMessages.LECTURE_NOT_FOUND);
        }
        const courses = await courseRepository.findByLecturerId(lecturer._id.toString());
        if (!courses.length) {
            throw new ApiError(  HttpStatus.NOT_FOUND, "No courses found for lecturer");
        }
        return courses;
    }
}

export default new LecturerService();