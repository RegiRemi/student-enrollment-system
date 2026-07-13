import EnrollmentRepository from "../reporsitory/enrollment.repository";
import StudentRepository from "../reporsitory/student.reporsitory";
import CourseRepository from "../reporsitory/course.repository";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { StudentMessages, CourseMessage, EntrollmentMessage } from "../common/messages";


class EnrollmentService {

    async enroll(userId: string, courseId: string) {

        const student = await StudentRepository.findByUserId(userId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_PROFILE_NOT_FOUND);
        }

        const course = await CourseRepository.findById(courseId);
        if (!course) {
            throw new ApiError(HttpStatus.NOT_FOUND, CourseMessage.COURSE_NOT_FOUND);
        }

        const alreadyEnrolled = await EnrollmentRepository.findEnrollment(student._id.toString(), courseId);
        if (alreadyEnrolled) {
            throw new ApiError(HttpStatus.CONFLICT, EntrollmentMessage.COURSE_ALREADY_ENTROlLED);
        }

        if (!course.isEnrollmentOpen) {
            throw new ApiError(HttpStatus.BAD_REQUEST, EntrollmentMessage.ENTROLLMENT_CLOSED);
        }

        if (course.availableSeats <= 0) {
            throw new ApiError(HttpStatus.BAD_REQUEST, EntrollmentMessage.NO_AVAILABLE_SEAT);
        }

        if (course.department !== student.department) {
            throw new ApiError(HttpStatus.FORBIDDEN, EntrollmentMessage.CANT_ENTROLL_ANOTHER_DEPARMENT);
        }

        const enrollment = await EnrollmentRepository.create({ studentId: student._id, courseId });
        await CourseRepository.decreaseSeat(courseId);

        return enrollment;
    }

    async withdraw(userId: string, courseId: string) {

        const student = await StudentRepository.findByUserId(userId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND);
        }

        const enrollment = await EnrollmentRepository.findEnrollment(student._id.toString(), courseId);

        if (!enrollment) {
            throw new ApiError(HttpStatus.NOT_FOUND, EntrollmentMessage.ENTROLLMENT_NOT_FOUND);
        }

        await EnrollmentRepository.delete(student._id.toString(),courseId);
        await CourseRepository.increaseSeat(courseId);

        return enrollment;
    }

    async getStudentCourses(userId: string) {
        const student = await StudentRepository.findByUserId(userId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND);
        }
        return EnrollmentRepository.findStudentCourses(student._id.toString());
    }

    async getCourseStudents(courseId: string) {
        return EnrollmentRepository.findCourseStudents(courseId);

    }
}


export default new EnrollmentService();