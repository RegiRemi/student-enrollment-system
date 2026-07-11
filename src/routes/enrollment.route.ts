import { Router } from "express";
import { enrollCourse, withdrawCourse, getStudentCourses, getCourseStudents } from "../controller/enrollment.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";

const enrollmentRoutes = Router();

enrollmentRoutes.post("/",authMiddleware,authorize(UserRole.STUDENT),enrollCourse);
enrollmentRoutes.delete( "/:courseId", authMiddleware, authorize(UserRole.STUDENT), withdrawCourse as any);
enrollmentRoutes.get("/students/my/courses",authMiddleware,authorize(UserRole.STUDENT),getStudentCourses);
enrollmentRoutes.get("/lecturers/:courseId/students",authMiddleware, authorize(UserRole.LECTURER),getCourseStudents as any);

export default enrollmentRoutes;