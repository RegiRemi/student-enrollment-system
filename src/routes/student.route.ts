import { Router } from "express";
import { getStudentProfile, getStudentById, getStudents } from "../controller/student.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";
import { validationMiddleware } from "../middleware/validate.middleware";
import studentValidation from "../validation/student.validation";

const studentRoutes = Router();
studentRoutes.get('/my', authMiddleware, authorize(UserRole.STUDENT), getStudentProfile)
studentRoutes.get('/:studentId', authMiddleware, authorize(UserRole.LECTURER),    validationMiddleware(studentValidation.studentIdSchema),getStudentById as any)  // Leacture only 
studentRoutes.get('/', authMiddleware, authorize(UserRole.LECTURER), getStudents)
export default studentRoutes

