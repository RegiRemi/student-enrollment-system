import mongoose, { Schema } from "mongoose";

const studentSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    studentId: {
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: String,
        required: true
    },

}, {
    timestamps: true
});

const StudentModel = mongoose.model("Student", studentSchema);

export default StudentModel