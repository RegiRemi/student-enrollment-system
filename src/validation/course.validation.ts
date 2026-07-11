import { z } from "zod";

export class CourseValidation {

    createCourseSchema = z.object({
        body: z.object({
            courseCode: z
                .string()
                .min(2, "Course code is required"),

            courseName: z
                .string()
                .min(3, "Course name is required"),

            department: z
                .string()
                .min(2, "Department is required"),

            capacity: z
                .number()
                .int()
                .positive("Capacity must be greater than 0")
        })
    });

    updateCourseSchema = z.object({
        body: z.object({
            courseName: z.string().min(3).optional(),
            department: z.string().optional(),
            capacity: z.number().int().positive().optional(),
            isEnrollmentOpen: z.boolean().optional()
        })
    });

    courseIdSchema = z.object({
        params: z.object({
            courseId: z.string().length(24, "Invalid Course ID")
        })
    });

}

export default new CourseValidation();