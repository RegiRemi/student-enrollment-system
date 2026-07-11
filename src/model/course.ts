import mongoose, { Schema } from "mongoose";


const courseSchema = new Schema(
    {
        courseCode: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true
        },

        courseName: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        department: {
            type: String,
            required: true
        },


        capacity: {
            type: Number,
            required: true,
            min: 1
        },


        availableSeats: {
            type: Number,
            required: true,
            min: 0
        },


        isEnrollmentOpen: {
            type: Boolean,
            default: true
        },


        lecturerId: {
            type: Schema.Types.ObjectId,
            ref: "Lecturer",
            required: true
        }

    },
    {
        timestamps: true
    }
);


const CourseModel = mongoose.model(
    "Course",
    courseSchema
);


export default CourseModel;