import lecturerRepository from "../reporsitory/lecture.reporsitory";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { LeactureMessages } from "../common/messages";


class LecturerService {

    async getMyProfile(userId: string) {
        const lecturer = await lecturerRepository.findByUserId(userId);
        if (!lecturer) {
            throw new ApiError(HttpStatus.NOT_FOUND, LeactureMessages.LECTURE_PROFILE_NOT_FOUND);
        }
        return lecturer;
    }

    async getTeachingCourses(userId: string){
        const course = await lecturerRepository.findCourses(userId);
        if(course.length <= 0){
             throw new ApiError(HttpStatus.NOT_FOUND, LeactureMessages.LECTURE_NO_COURSES);
        }
        return course;
    }
}
export default new LecturerService();