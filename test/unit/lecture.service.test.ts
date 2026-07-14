import lectureService from "../../src/service/lecture.service";
import LecturerRepository from "../../src/reporsitory/lecture.reporsitory";
import courseRepository from "../../src/reporsitory/course.repository";

jest.mock("../../src/reporsitory/lecture.reporsitory");
jest.mock("../../src/reporsitory/course.repository");

describe("LecturerService", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should return lecturer profile successfully", async () => {

        const mockLecturer = {
            _id: "lecturer123",
            employeeId: "EMP001",
            department: "Computer Engineering",
            userId: {
                name: "John",
                email: "john@gmail.com",
                role: "Lecturer"
            }
        };

        (LecturerRepository.findByUserId as jest.Mock)
            .mockResolvedValue(mockLecturer);

        const result = await lectureService.getMyProfile("user123");

        expect(LecturerRepository.findByUserId)
            .toHaveBeenCalledWith("user123");

        expect(result)
            .toEqual(mockLecturer);

    });

    it("should throw error when lecturer not found", async () => {

        (LecturerRepository.findByUserId as jest.Mock)
            .mockResolvedValue(null);

        await expect(lectureService.getMyProfile("invalid-user"))
            .rejects
            .toThrow("Lecture profile not found");
    });


    // it("should return lecturer courses successfully", async () => {

    //     const courses = [
    //         {
    //             courseCode: "CS101",
    //             courseName: "Operating Systems"
    //         },
    //         {
    //             courseCode: "CS102",
    //             courseName: "Data Stucture"
    //         }
    //     ];

    //     (LecturerRepository.findCourses as jest.Mock)
    //         .mockResolvedValue(courses);

    //     const result = await lectureService.getTeachingCourses("lecturer123");

    //     expect(LecturerRepository.findCourses)
    //         .toHaveBeenCalledWith("lecturer123");

    //     expect(result)
    //         .toEqual(courses);

    // });


    // it("should throw the message lecturer has no courses", async () => {

    //     (LecturerRepository.findCourses as jest.Mock)
    //         .mockResolvedValue([]);

    //     await expect(lectureService.getTeachingCourses("lecturer123"))
    //         .rejects
    //         .toThrow("Lecture not found");
    // });

    it("should return lecturer courses successfully", async () => {

    const lecturer = {
        _id: "lecturer123"
    };


    const courses = [
        {
            courseCode: "CS101",
            courseName: "Operating Systems"
        },
        {
            courseCode: "CS102",
            courseName: "Data Structure"
        }
    ];


    (LecturerRepository.findByUserId as jest.Mock)
        .mockResolvedValue(lecturer);


    (courseRepository.findByLecturerId as jest.Mock)
        .mockResolvedValue(courses);



    const result =
        await lectureService.getTeachingCourses(
            "user123"
        );



    expect(LecturerRepository.findByUserId)
        .toHaveBeenCalledWith("user123");


    expect(courseRepository.findByLecturerId)
        .toHaveBeenCalledWith("lecturer123");


    expect(result)
        .toEqual(courses);

});
});