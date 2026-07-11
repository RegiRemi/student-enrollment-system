import mongoose, { Schema } from "mongoose";

const enrollmentSchema = new Schema(
    {
        studentId: {
            type: Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        courseId: {
            type: Schema.Types.ObjectId,
            ref: "Course",
            required: true
        }

    },
    {
        timestamps: true
    });

enrollmentSchema.index(
    {
        studentId: 1,
        courseId: 1
    },
    {
        unique: true
    }
);

const entrollmentModel = mongoose.model("Entrollment", enrollmentSchema);
export default entrollmentModel;