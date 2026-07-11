import CourseModel from "../model/course";

export class CourseRepository {


    async create(data: any) {
        return CourseModel.create(data);
    }

    async findAll(skip: number, limit: number) {
        return CourseModel.find().skip(skip).limit(limit).populate("lecturerId" , " department")
    }

    async findById(id: string) {
        return CourseModel.findById(id).populate("lecturerId", "department");
    }

    async findByCode(courseCode: string) {
        return CourseModel.findOne({ courseCode });
    }

    async findByLecturerId(lecturerId: string) {
        return CourseModel.find({ lecturerId });
    }

    async update(id: string, data: any) {
        return CourseModel.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id: string) {
        return CourseModel.findByIdAndDelete(id);
    }

}
