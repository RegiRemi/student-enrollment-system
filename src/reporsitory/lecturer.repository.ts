import LecturerModel from "../model/lecturer";


class LecturerRepository {


    async findByUserId(userId: string) {
        return LecturerModel.findOne({ userId }).populate("userId", "name email role");
    }


    async findByEmployeeId(employeeId: string) {
        return LecturerModel.findOne({ employeeId }).populate("userId", "name email role");
    }

    // n
    // async findCourses(lecturerId: string) {
    //     return await CourseModel.find({
    //         lecturerId
    //     });
    // }

}


export default new LecturerRepository();