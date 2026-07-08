import { Router } from "express";
import { getStudentProfile, getStudentById } from "../controller/student.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const studentRoutes = Router();
studentRoutes.get('/getStudentProfile', authMiddleware, getStudentProfile)
studentRoutes.get('/getstudent/:id', authMiddleware, getStudentById)  // Leacture only 
export default studentRoutes

