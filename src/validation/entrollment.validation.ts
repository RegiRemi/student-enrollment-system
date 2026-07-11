import { z } from "zod";

export class EnrollmentValidation {

    enrollSchema = z.object({
        body: z.object({
            courseId: z.string().length(24, "Invalid Course ID")
        })
    });

    withdrawSchema = z.object({
        params: z.object({
            courseId: z.string().length(24, "Invalid Course ID")
        })
    });

}

export default new EnrollmentValidation();