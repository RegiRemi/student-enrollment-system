import { Router } from "express";
import { createCourse, getCourses, getCourse, updateCourse, deleteCourse } from "../controller/course.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";

const courseRouter = Router();

courseRouter.post("/", authMiddleware, authorize(UserRole.LECTURER), createCourse);
courseRouter.get("/", authMiddleware, getCourses);
courseRouter.get("/:courseId", authMiddleware, getCourse as any);
courseRouter.put( "/:courseId", authMiddleware, authorize(UserRole.LECTURER), updateCourse as any);
courseRouter.delete("/:courseId",authMiddleware,authorize(UserRole.LECTURER), deleteCourse as any);

export default courseRouter;