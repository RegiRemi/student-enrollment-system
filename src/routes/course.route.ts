import { Router } from "express";
import { createCourse, getCourses, getCourse, updateCourse, deleteCourse } from "../controller/course.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { UserRole } from "../common/user";
import { CourseValidation } from "../validation/course.validation";
import { validationMiddleware } from "../middleware/validate.middleware";

const courseRouter = Router();
const courseValidation = new CourseValidation();

courseRouter.post("/", authMiddleware, authorize(UserRole.LECTURER), validationMiddleware(courseValidation.createCourseSchema), createCourse);
courseRouter.get("/", authMiddleware, getCourses);
courseRouter.get("/:courseId", authMiddleware, getCourse as any);
courseRouter.put("/:courseId", authMiddleware, authorize(UserRole.LECTURER), validationMiddleware(courseValidation.updateCourseSchema), updateCourse as any);
courseRouter.delete("/:courseId", authMiddleware, authorize(UserRole.LECTURER), deleteCourse as any);

export default courseRouter;