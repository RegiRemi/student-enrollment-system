import enrollmentService from "../../src/service/enrollment.service";
import EnrollmentRepository from "../../src/reporsitory/enrollment.repository";
import CourseRepository from "../../src/reporsitory/course.repository";
import StudentRepository from "../../src/reporsitory/student.reporsitory";

jest.mock("../../src/reporsitory/enrollment.repository");
jest.mock("../../src/reporsitory/course.repository");
jest.mock("../../src/reporsitory/student.reporsitory");

describe("EnrollmentService", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    // it("should enroll student successfully", async () => {

    //     (StudentRepository.findByUserId as jest.Mock)
    //         .mockResolvedValue({
    //             _id: "student123",
    //             department: "Computer Engineering"
    //         });

    //     (CourseRepository.findById as jest.Mock)
    //         .mockResolvedValue({
    //             _id: "course123",
    //             department: "Computer Engineering",
    //             availableSeats: 20,
    //             isEnrollmentOpen: true
    //         });

    //     (EnrollmentRepository.findEnrollment as jest.Mock)
    //         .mockResolvedValue(null);

    //     (EnrollmentRepository.create as jest.Mock)
    //         .mockResolvedValue({
    //             studentId: "student123",
    //             courseId: "course123"
    //         });

    //     const result = await enrollmentService.enroll("user123",
    //         "course123"
    //     );

    //     expect(result).toBeDefined();
    // });

    it("should enroll student successfully", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue({
                _id: "student123",
                department: "Computer Engineering"
            });

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue({
                _id: "course123",
                department: "Computer Engineering",
                availableSeats: 20,
                isEnrollmentOpen: true
            });

        (EnrollmentRepository.findEnrollment as jest.Mock)
            .mockResolvedValue(null);

        (CourseRepository.decreaseSeat as jest.Mock)
            .mockResolvedValue({
                availableSeats: 19
            });

        (EnrollmentRepository.create as jest.Mock)
            .mockResolvedValue({
                studentId: "student123",
                courseId: "course123"
            });

        const result = await enrollmentService.enroll("user123", "course123");

        expect(result)
            .toBeDefined();

        expect(CourseRepository.decreaseSeat)
            .toHaveBeenCalledWith("course123", expect.any(Object));
    });


    it("should reject duplicate enrollment", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue({
                _id: "student123"
            });

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue({
                _id: "course123"
            });

        (EnrollmentRepository.findEnrollment as jest.Mock)
            .mockResolvedValue({
                _id: "enrollment123"
            });

        await expect(
            enrollmentService.enroll(
                "user123",
                "course123"
            )

        ).rejects.toThrow("Already enrolled in this course");

    });


    it("should reject closed course", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue({
                _id: "student123",
                department: "Computer Engineering"
            });

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue({
                isEnrollmentOpen: false
            });

        (EnrollmentRepository.findEnrollment as jest.Mock)
            .mockResolvedValue(null);

        await expect(

            enrollmentService.enroll(
                "user123",
                "course123"
            )

        ).rejects.toThrow("Enrollment is closed");
    });


    it("should reject full course", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue({
                _id: "student123",
                department: "Computer Engineering"
            });

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue({
                department: "Computer Engineering",
                availableSeats: 0,
                isEnrollmentOpen: true
            });

        (EnrollmentRepository.findEnrollment as jest.Mock)
            .mockResolvedValue(null);

        (CourseRepository.decreaseSeat as jest.Mock)
            .mockResolvedValue(null);

        await expect(
            enrollmentService.enroll(
                "user123",
                "course123"
            )

        ).rejects.toThrow("No available seats");

    });


    it("should withdraw successfully", async () => {

        (StudentRepository.findByUserId as jest.Mock)
            .mockResolvedValue({ _id: "student123" });

        (EnrollmentRepository.findEnrollment as jest.Mock)
            .mockResolvedValue({ _id: "enrollment123", courseId: "course123" });

        (EnrollmentRepository.delete as jest.Mock)
            .mockResolvedValue({ _id: "enrollment123", courseId: "course123" });

        (CourseRepository.increaseSeat as jest.Mock)
            .mockResolvedValue(true);

        (CourseRepository.increaseSeat as jest.Mock)
            .mockResolvedValue({ availableSeats: 10 });

        const result = await enrollmentService.withdraw("user123", "course123");

        expect(result).toEqual({ _id: "enrollment123", courseId: "course123" });

        expect(CourseRepository.increaseSeat
        ).toHaveBeenCalledWith("course123", expect.any(Object));

    });


    it("should return enrolled courses", async () => {

        const courses = [
            { courseCode: "CS101" },
            { courseCode: "CS102" }
        ];

        (EnrollmentRepository.findStudentCourses as jest.Mock)
            .mockResolvedValue(courses);

        const result =
            await enrollmentService.getStudentCourses("student123");

        expect(result).toEqual(courses);

    });


    it("should return students in course", async () => {

        const students = [
            {
                studentId: "SE2026001"
            }
        ];

        (EnrollmentRepository.findCourseStudents as jest.Mock)
            .mockResolvedValue(students);

        const result =
            await enrollmentService.getCourseStudents("course123");

        expect(result).toEqual(students);

    });

});