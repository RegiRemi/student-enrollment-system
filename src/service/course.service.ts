import { CourseRepository } from "../reporsitory/course.repository";
import LecturerRepository from "../reporsitory/lecture.reporsitory";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { LeactureMessages, CourseMessage } from "../common/messages";


const courseRepository = new CourseRepository();

class CourseService {

    async createCourse(userId: string, data: any) {

        const lecturer = await LecturerRepository.findByUserId(userId);
        if (!lecturer) {
            throw new ApiError(HttpStatus.NOT_FOUND, LeactureMessages.LECTURE_NOT_FOUND);
        }

        const existingCourse = await courseRepository.findByCode(data.courseCode);
        if (existingCourse) {
            throw new ApiError(HttpStatus.CONFLICT, CourseMessage.COURSE_ALREADY_EXIT);
        }

        return courseRepository.create({
            ...data,
            availableSeats: data.capacity,
            lecturerId: lecturer._id
        });
    }

    async getCourses(page: number, limit: number) {
        const skip = (page - 1) * limit;
        return courseRepository.findAll(skip, limit);
    }

    async getCourse(id: string) {
        const course = await courseRepository.findById(id);
        if (!course) {
            throw new ApiError(HttpStatus.NOT_FOUND, CourseMessage.COURSE_NOT_FOUND);
        }
        return course;
    }

    async updateCourse(id: string, data: any) {
        const course = await courseRepository.update(id, data);
        if (!course) {
            throw new ApiError(HttpStatus.NOT_FOUND, CourseMessage.COURSE_NOT_FOUND );
        }
        return course;
    }

    async deleteCourse(id: string) {
        const course = await courseRepository.delete(id);
        if (!course) {
            throw new ApiError(HttpStatus.NOT_FOUND, CourseMessage.COURSE_NOT_FOUND);
        }
        return course;
    }
}

export default new CourseService();