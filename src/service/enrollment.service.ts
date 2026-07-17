// import EnrollmentRepository from "../reporsitory/enrollment.repository";
// import StudentRepository from "../reporsitory/student.reporsitory";
// import CourseRepository from "../reporsitory/course.repository";
// import { ApiError } from "../utils/apiError";
// import { HttpStatus } from "../common/httpStatus";
// import { StudentMessages, CourseMessage, EntrollmentMessage } from "../common/messages";
// import mongoose from "mongoose";
// import log from '../utils/logger'

// class EnrollmentService {

//     async enroll(userId: string, courseId: string) {

//         const session = await mongoose.startSession();

//         try {

//             session.startTransaction()
//             log.info("mongodb Transaction statred")

//             const student = await StudentRepository.findByUserId(userId);
//             if (!student) {
//                 throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_PROFILE_NOT_FOUND);
//             }

//             const course = await CourseRepository.findById(courseId);
//             if (!course) {
//                 throw new ApiError(HttpStatus.NOT_FOUND, CourseMessage.COURSE_NOT_FOUND);
//             }

//             const alreadyEnrolled = await EnrollmentRepository.findEnrollment(student._id.toString(), courseId);
//             if (alreadyEnrolled) {
//                 throw new ApiError(HttpStatus.CONFLICT, EntrollmentMessage.COURSE_ALREADY_ENTROlLED);
//             }

//             if (!course.isEnrollmentOpen) {
//                 throw new ApiError(HttpStatus.BAD_REQUEST, EntrollmentMessage.ENTROLLMENT_CLOSED);
//             }

//             if (course.department !== student.department) {
//                 throw new ApiError(HttpStatus.FORBIDDEN, EntrollmentMessage.CANT_ENTROLL_ANOTHER_DEPARMENT);
//             }

//             const updatedCourse = await CourseRepository.decreaseSeat(courseId, session);
//             if (!updatedCourse) {
//                 throw new ApiError(HttpStatus.BAD_REQUEST, EntrollmentMessage.NO_AVAILABLE_SEAT);
//             }

//             const enrollment = await EnrollmentRepository.create({ studentId: student._id, courseId }, session);

//             await session.commitTransaction();
//             log.info("MongoDB Transaction committed");

//             return enrollment;

//         } catch (error) {
//             await session.abortTransaction();
//             log.error("MongoDB Transaction aborted");
//             throw error;

//         } finally {
//             session.endSession();
//         }
//     }

//     async withdraw(userId: string, courseId: string) {

//         const session = await mongoose.startSession();

//         try {
//             session.startTransaction();

//             const student = await StudentRepository.findByUserId(userId);
//             if (!student) {
//                 throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND);
//             }

//             const enrollment = await EnrollmentRepository.findEnrollment(student._id.toString(), courseId);
//             if (!enrollment) {
//                 throw new ApiError(HttpStatus.NOT_FOUND, EntrollmentMessage.ENTROLLMENT_NOT_FOUND);
//             }

//             await EnrollmentRepository.delete(student._id.toString(), courseId, session);
//             await CourseRepository.increaseSeat(courseId, session);
//             await session.commitTransaction();
//             log.info("Withdrawal transaction committed");

//             return enrollment;

//         } catch (err) {
//             await session.abortTransaction();
//             log.error("Withdrawal transaction aborted");
//             throw err;

//         } finally {
//             session.endSession();
//         }


//     }

//     async getStudentCourses(userId: string) {
//         const student = await StudentRepository.findByUserId(userId);
//         if (!student) {
//             throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND);
//         }
//         return EnrollmentRepository.findStudentCourses(student._id.toString());
//     }

//     async getCourseStudents(courseId: string) {
//         return EnrollmentRepository.findCourseStudents(courseId);

//     }
// }


// export default new EnrollmentService();\


//hfyasdgsay tdsat gtfdtr gfedtgwsaf