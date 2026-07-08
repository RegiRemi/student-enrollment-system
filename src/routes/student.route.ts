import { Router } from "express";
import { getStudentProfile, getStudentById, getStudents } from "../controller/student.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";

const studentRoutes = Router();
studentRoutes.get('/getStudentProfile', authMiddleware, authorize(UserRole.STUDENT), getStudentProfile)
studentRoutes.get('/getstudent/:studentId', authMiddleware, authorize(UserRole.LECTURER), getStudentById as any)  // Leacture only 
studentRoutes.get('/', authMiddleware, authorize(UserRole.LECTURER), getStudents)
export default studentRoutes

