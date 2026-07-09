import { Router } from "express";
import { getMyProfile, getCourses } from "../controller/lecture.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";


const lecturerRoutes = Router();

lecturerRoutes.get("/my",authMiddleware,authorize(UserRole.LECTURER),getMyProfile);
lecturerRoutes.get("/my/courses",authMiddleware,authorize(UserRole.LECTURER),getCourses);

export default lecturerRoutes;