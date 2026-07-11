import StudentRepository  from "../reporsitory/student.reporsitory";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { StudentMessages } from "../common/messages";

class StudentService {

    async getStudentProfile(userId: string) {
        const student = await StudentRepository.findByUserId(userId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_PROFILE_NOT_FOUND);
        }
        return student;
    }

    async getStudentById(studentId: string) {
        const student = await StudentRepository.findByStudentId(studentId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND);
        }
        return student;

    }


    async getStudents(page: number,limit: number) {
        const skip = (page - 1) * limit;
        return StudentRepository.findAll(skip,limit);

    }
}

export default new StudentService()