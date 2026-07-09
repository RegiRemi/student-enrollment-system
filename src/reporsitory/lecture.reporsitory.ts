import LecturerModel from "../model/lecturer";
import CourseModel from "../model/course";


class LecturerRepository {

    async findByUserId(userId: string) {
        return LecturerModel.findOne({ userId }).populate("userId", "name email role");
    }

    async findCourses(userId: string) {
        return await CourseModel.find({userId});
    }

}

export default new LecturerRepository();