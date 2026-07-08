import mongoose,{Schema} from "mongoose";

const lecturerSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    },
    employeeId:{
        type:String,
        required:true,
        unique:true
    },
    department:{
        type:String,
        required:true
    }
},{
    timestamps:true
});

const LecturerModel = mongoose.model("Lecturer",lecturerSchema);
export default LecturerModel;