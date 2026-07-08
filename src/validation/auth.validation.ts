// import { z } from "zod";
// import { UserRole } from "../common/user";

// export class authValidation {

//     public registerSchema = z.object({
//         body: z.object({
//             name: z
//                 .string()
//                 .min(3)
//                 .max(100, "ame must be at least 3 characters"),

//             email: z
//                 .email("Invalid email address"),

//             password: z
//                 .string()
//                 .min(6, "Password must be at least 6 characters"),

//             role: z.enum([UserRole.STUDENT, UserRole.LECTURER]),


//             studentId: z.string().optional(),
//             employeeId: z.string().optional(),
//             department: z.string().optional(),
//             year: z.number().optional()
//         })
//     }).superRefine((data, ctx) => {

//         if (data.role === UserRole.STUDENT) {
//             if (!data.studentId) {
//                 ctx.addIssue({
//                     code: "custom",
//                     path: ["studentId"],
//                     message: "Student ID is required"
//                 });

//             }
//             if (!data.department) {
//                 ctx.addIssue({
//                     code: "custom",
//                     path: ["department"],
//                     message: "Department is required"

//                 });
//             }
//         }

//         if (data.role === UserRole.LECTURER) {
//             if (!data.employeeId) {
//                 ctx.addIssue({
//                     code: "custom",
//                     path: ["employeeId"],
//                     message: "Employee ID is required"
//                 });

//             }
//             if (!data.department) {
//                 ctx.addIssue({
//                     code: "custom",
//                     path: ["department"],
//                     message: "Department is required"
//                 });
//             }
//         }
//     });

//     public loginSchema = z.object({
//         body: z.object({
//             email: z.email("Invalid email address"),
//             password: z.string().min(6, "Password must be at least 6 characters")

//         })

//     });
// }


import { z } from "zod";
import { UserRole } from "../common/user";

class AuthValidation {

    public registerSchema = z.object({
        body: z.object({
            name: z
                .string()
                .min(3)
                .max(100, "Name must be at least 3 characters"),

            email: z
                .email("Invalid email address"),

            password: z
                .string()
                .min(6, "Password must be at least 6 characters"),

            role: z.enum([ UserRole.STUDENT, UserRole.LECTURER]),

            studentId: z.string().optional(),
            employeeId: z.string().optional(),
            department: z.string().optional(),
            year: z.number().optional()
        }).superRefine((data, ctx) => {

                if (data.role === UserRole.STUDENT) {
                    if (!data.studentId) {
                        ctx.addIssue({
                            code: "custom",
                            path: ["studentId"],
                            message: "Student ID is required"
                        });
                    }

                    if (!data.department) {
                        ctx.addIssue({
                            code: "custom",
                            path: ["department"],
                            message: "Department is required"
                        });
                    }
                }

                if (data.role === UserRole.LECTURER) {
                    if (!data.employeeId) {
                        ctx.addIssue({
                            code: "custom",
                            path: ["employeeId"],
                            message: "Employee ID is required"
                        });
                    }
                    if (!data.department) {
                        ctx.addIssue({
                            code: "custom",
                            path: ["department"],
                            message: "Department is required"
                        });
                    }
                }
            })
    });

    public loginSchema = z.object({
        body: z.object({
            email: z.email("Password enter the Email"),
            password: z
                .string()
                .min(6,"Password must be at least 6 characters")

        })

    });


}
export default AuthValidation