import log  from "../utils/logger";
import StudentModel from "../model/student";

class StudentRepository {

    async findByUserId(userId:string){
        return await StudentModel.findOne({userId}).populate("userId");
    }

    async findByStudentId(studentId:string){
        return StudentModel.findOne({studentId}).populate("userId","name email role");
    }

    async findAll(skip:number, limit:number){
        return StudentModel.find().skip(skip).limit(limit).populate("userId","name email role");
    }
}

export default new StudentRepository()

