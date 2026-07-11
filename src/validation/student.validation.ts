import { z } from "zod";

export class StudentValidation {

    studentIdSchema = z.object({
        params: z.object({
            studentId: z.string()
        })
    });

}

export default new StudentValidation();