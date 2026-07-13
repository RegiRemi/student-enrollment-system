import studentService from "../../src/service/student.service";
import StudentRepository from "../../src/reporsitory/student.reporsitory";


jest.mock("../../src/reporsitory/student.reporsitory");

describe("StudentService", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should return student profile successfully", async () => {
        const mockStudent = {
            _id: "student123",
            studentId: "SE2026001",
            department: "Computer Engineering",
            userId: {
                name: "Kamal",
                email: "kamal@gmail.com"
            }
        };

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue(mockStudent);

        const result = await studentService.getStudentProfile("user123");

        expect(StudentRepository.findByUserId)
            .toHaveBeenCalledWith("user123");

        expect(result)
            .toEqual(mockStudent);

    });


    it("should throw error when student profile not found", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue(null);

        await expect(studentService.getStudentProfile("wrong-user"))
            .rejects
            .toThrow("Student profile not found");

    });


    it("should throw error when student does not exist", async () => {

        (StudentRepository.findByStudentId as jest.Mock)
            .mockResolvedValue(null);

        await expect(studentService.getStudentById("INVALID_ID"))
            .rejects
            .toThrow("Student not found");
    });

});