import CourseRepository from "../../src/reporsitory/course.repository";
import LecturerRepository from "../../src/reporsitory/lecture.reporsitory";
import courseService from "../../src/service/course.service";


jest.mock("../../src/reporsitory/course.repository");
jest.mock("../../src/reporsitory/lecture.reporsitory");


describe("CourseService", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create course successfully", async () => {

        const lecturer = { _id: "lecturer123" };

        (LecturerRepository.findByUserId as jest.Mock)
            .mockResolvedValue(lecturer);

        (CourseRepository.findByCode as jest.Mock)
            .mockResolvedValue(null);

        const mockCourse = {
            courseCode: "CS101",
            courseName: "Operating Systems",
            department: "Computer Engineering",
            capacity: 20,
            availableSeats: 50,
            lecturerId: "lecturer123"
        };

        (CourseRepository.create as jest.Mock)
            .mockResolvedValue(mockCourse);

        const result =
            await courseService.createCourse(
                "user123",
                {
                    courseCode: "CS101",
                    courseName: "Operating Systems",
                    department: "Computer Engineering",
                    capacity: 50
                }
            );

        expect(CourseRepository.create)
            .toHaveBeenCalled();

        expect(result.courseCode)
            .toBe("CS101");
    });


    it("should throw error when lecturer does not exist", async () => {

        (LecturerRepository.findByUserId as jest.Mock)
            .mockResolvedValue(null);

        await expect(
            courseService.createCourse("wrong-user",
                {
                    courseCode: "CS101",
                    courseName: "OS",
                    capacity: 50
                }
            )
        )
            .rejects
            .toThrow();

    });


    it("should reject duplicate course code", async () => {

        (LecturerRepository.findByUserId as jest.Mock)
            .mockResolvedValue({ _id: "lecturer123" });


        (CourseRepository.findByCode as jest.Mock)
            .mockResolvedValue({ courseCode: "CS101" });

        await expect(
            courseService.createCourse("user123",
                {
                    courseCode: "CS101",
                    courseName: "OS",
                    capacity: 50
                }
            )
        ).rejects
            .toThrow("Course already exists");
    });

    it("should return paginated courses", async () => {

        const courses = [
            { courseCode: "CS101" }
        ];

        (CourseRepository.findAll as jest.Mock)
            .mockResolvedValue(courses);

        const result = await courseService.getCourses(1, 10);

        expect(CourseRepository.findAll)
            .toHaveBeenCalledWith(0, 10);

        expect(result)
            .toEqual(courses);
    });

    it("should return course by id", async () => {
        const course = {
            _id: "course123",
            courseName: "AI"
        };

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue(course);

        const result = await courseService.getCourse("course123");

        expect(result).toEqual(course);

    });


    it("should throw error when course not found", async () => {

        (CourseRepository.findById as jest.Mock)
            .mockResolvedValue(null);

        await expect(courseService.getCourse("wrong-id"))
            .rejects
            .toThrow("Course not found");
    });

    it("should update course successfully", async () => {

        const updatedCourse = { courseName: "Advanced AI" };

        (CourseRepository.update as jest.Mock)
            .mockResolvedValue(updatedCourse);

        const result = await courseService.updateCourse("course123",
            { courseName: "Advanced AI" }
        );

        expect(result)
            .toEqual(updatedCourse);

    });

    it("should delete course successfully", async () => {
        (CourseRepository.delete as jest.Mock)
            .mockResolvedValue(true);

        const result = await courseService.deleteCourse("course123");

        expect(result).toBe(true);
    });
});

