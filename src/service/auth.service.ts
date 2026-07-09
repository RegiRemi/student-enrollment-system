import bcrypt from "bcrypt";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import { generateToken } from "../utils/jwt";
import log from "../utils/logger";
import UserModel from "../model/user";
import StudentModel from "../model/student";
import LecturerModel from "../model/lecturer";
import { User, UserRole } from "../common/user";
import { AuthMessages, StudentMessages, LeactureMessages } from "../common/messages";


export class AuthService {

    public async userRegisterService(data: User) {

        const { name, email, password, role, studentId, employeeId, department } = data;

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            throw new ApiError(HttpStatus.CONFLICT, AuthMessages.EMAIL_ALREADY_EXISTS);
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        if (role === UserRole.STUDENT) {
            if (!studentId || !department) {
                throw new ApiError(HttpStatus.BAD_REQUEST, StudentMessages.STUDENT_DETAILS_MISSING);
            }
            await StudentModel.create({ userId: user._id, studentId, department });
        }

        if (role === UserRole.LECTURER) {
            if (!employeeId || !department) {
                throw new ApiError(HttpStatus.BAD_REQUEST, LeactureMessages.LECTURE_DETAILS_MISSING);
            }
            await LecturerModel.create({
                userId: user._id,
                employeeId,
                department
            });


        }
        log.info({ message: AuthMessages.REGISTER_SUCCESS, userId: user._id });
        const token = generateToken(user);

        return { user, token };

    };


    public async userLoginService(email: string, password: string) {

        const user = await UserModel.findOne({ email });
        if (!user) {
            throw new ApiError(HttpStatus.NOT_FOUND, "User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new ApiError(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }

        const token = generateToken(user);

        log.info({
            message: AuthMessages.LOGIN_SUCCESS, userId: user._id
        });

        return { user, token };
    };
}

