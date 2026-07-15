
import bcrypt from "bcrypt";
import { AuthService } from "../../src/service/auth.service";
import UserModel from "../../src/model/user";
import StudentModel from "../../src/model/student";
import LecturerModel from "../../src/model/lecturer";
import { generateToken } from "../../src/utils/jwt";
import { UserRole } from "../../src/common/user";


jest.mock("../../src/model/user");
jest.mock("../../src/model/student");
jest.mock("../../src/model/lecturer");
jest.mock("../../src/utils/jwt");
jest.mock("bcrypt");

const authService = new AuthService();

describe("AuthService",()=>{

    beforeEach(()=>{
        jest.clearAllMocks();
    });
  
    it("should register student successfully", async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue(null);

        (bcrypt.hash as jest.Mock)
        .mockResolvedValue("hashedPassword");

        (UserModel.create as jest.Mock)
        .mockResolvedValue({
            _id:"user123",
            name:"Kamal",
            email:"kamal@gmail.com",
            role:UserRole.STUDENT
        });

        (StudentModel.create as jest.Mock)
        .mockResolvedValue({
            studentId:"SE2026001"
        });

        (generateToken as jest.Mock)
        .mockReturnValue("jwt-token");

        const result =await authService.userRegisterService({
            name:"Kamal",
            email:"kamal@gmail.com",
            password:"123456",
            role:UserRole.STUDENT,
            studentId:"SE2026001",
            department:"Computer Engineering"
        });


        expect(UserModel.create)
        .toHaveBeenCalled();

        expect(StudentModel.create)
        .toHaveBeenCalledWith({
            userId:"user123",
            studentId:"SE2026001",
            department:"Computer Engineering"
        });

        expect(result.token)
        .toBe("jwt-token");

    });


    it("should register lecturer successfully",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue(null);

        (bcrypt.hash as jest.Mock)
        .mockResolvedValue("hashedPassword");

        (UserModel.create as jest.Mock)
        .mockResolvedValue({
            _id:"user456",
            role:UserRole.LECTURER
        });

        (LecturerModel.create as jest.Mock)
        .mockResolvedValue({
            employeeId:"EMP001"
        });

        (generateToken as jest.Mock)
        .mockReturnValue("jwt-token");

        const result =
        await authService.userRegisterService({
            name:"John",
            email:"john@gmail.com",
            password:"123456",
            role:UserRole.LECTURER,
            employeeId:"EMP001",
            department:"Computer Engineering"

        });

        expect(LecturerModel.create)
        .toHaveBeenCalled();

        expect(result.token)
        .toBe("jwt-token");
    });


    it("should reject duplicate email",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue({
            email:"test@gmail.com"
        });

        await expect(
            authService.userRegisterService({
                name:"Test",
                email:"test@gmail.com",
                password:"123456",
                role:UserRole.STUDENT,
                studentId:"SE001",
                department:"IT"
            })
        )
        .rejects
        .toThrow("Email already registered");


    });


    it("should reject student without student details",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue(null);

        (bcrypt.hash as jest.Mock)
        .mockResolvedValue("hashed");

        (UserModel.create as jest.Mock)
        .mockResolvedValue({
            _id:"user123",
            role:UserRole.STUDENT
        });

        await expect(
            authService.userRegisterService({
                name:"Kamal",
                email:"student@gmail.com",
                password:"123456",
                role:UserRole.STUDENT
            })
        )
        .rejects
        .toThrow("Student details missing");
    });


    it("should login successfully",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue({
            _id:"user123",
            email:"student@gmail.com",
            password:"hashedPassword",
            role:UserRole.STUDENT
        });

        (bcrypt.compare as jest.Mock)
        .mockResolvedValue(true);

        (generateToken as jest.Mock)
        .mockReturnValue("jwt-token");

        const result =
        await authService.userLoginService(
            "student@gmail.com",
            "123456"
        );

        expect(result.token)
        .toBe("jwt-token");
    });


    it("should throw error when user does not exist",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue(null);

        await expect(
            authService.userLoginService(
                "wrong@gmail.com",
                "123456"
            )
        )
        .rejects
        .toThrow("User not found");
    });



    it("should reject invalid password",async()=>{

        (UserModel.findOne as jest.Mock)
        .mockResolvedValue({
            email:"student@gmail.com",
            password:"hashedPassword"
        });

        (bcrypt.compare as jest.Mock)
        .mockResolvedValue(false);

        await expect(
            authService.userLoginService(
                "student@gmail.com",
                "wrongpassword"
            )

        )
        .rejects
        .toThrow("Invalid credentials");

    });

});