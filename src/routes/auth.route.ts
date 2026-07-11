import { Router } from "express";
import { userlogin, userRegister } from "../controller/auth.controller";
import { validationMiddleware } from "../middleware/validate.middleware";
import authValidation from "../validation/auth.validation";


const authRoutes = Router();
authRoutes.post("/register", validationMiddleware(authValidation.registerSchema), userRegister);
authRoutes.post("/login", validationMiddleware(authValidation.loginSchema), userlogin);

export default authRoutes;