import { StudentRepository } from "../reporsitory/student.reporsitory";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { StudentMessages } from "../common/messages";

const studentRepository = new StudentRepository()
class StudentService {

    async getStudentProfile(userId: string) {
        const student = await studentRepository.findByUserId(userId);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_PROFILE_NOT_FOUND);
        }
        return student;
    }

    async getStudentById(id: string) {
        const student = await studentRepository.findById(id);
        if (!student) {
            throw new ApiError(HttpStatus.NOT_FOUND, StudentMessages.STUDENT_NOT_FOUND
            );
        }
        return student;
    }
}

export default new StudentService()