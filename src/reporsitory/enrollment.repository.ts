import EnrollmentModel from "../model/enrollment";


export class EnrollmentRepository {

    async findEnrollment(studentId: string, courseId: string) {
        return EnrollmentModel.findOne({ studentId, courseId });
    }

    async create(data: any) {
        return EnrollmentModel.create(data);
    }

    async delete(studentId: string, courseId: string) {
        return EnrollmentModel.findOneAndDelete({ studentId, courseId });
    }

    async findStudentCourses(studentId: string) {
        return EnrollmentModel.find({ studentId }).populate("courseId");
    }

    async findCourseStudents(courseId: string) {
        return EnrollmentModel.find({ courseId }).populate({
            path: "studentId",
            populate: { path: "userId", select: "name email" }
        });
    }

}

export default new EnrollmentRepository();