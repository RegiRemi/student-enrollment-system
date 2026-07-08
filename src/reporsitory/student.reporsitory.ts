import log  from "../utils/logger";
import StudentModel from "../model/student";

export class StudentRepository {

    async findByUserId(userId:string){
        return await StudentModel.findOne({userId}).populate("userId");
    }

    async findById(studentId:string){
        return await StudentModel.findById(studentId).populate("userId");
    }
}
