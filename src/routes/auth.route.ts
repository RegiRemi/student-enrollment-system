import { Router } from "express";
import { userlogin, userRegister } from "../controller/auth.controller";
import { validationMiddleware } from "../middleware/validate.middleware";
import authValidation from "../validation/auth.validation";


const authvalidator = new authValidation()
const authRoutes = Router();
authRoutes.post("/register", validationMiddleware(authvalidator.registerSchema), userRegister);
authRoutes.post("/login", validationMiddleware(authvalidator.loginSchema), userlogin);

export default authRoutes;