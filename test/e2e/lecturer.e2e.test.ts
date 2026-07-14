import request from "supertest";
import app from "../../src/app";


describe("Lecturer E2E Tests", () => {

    let lecturerToken: string;
    let studentId!: string;
    let lecturerId: string;

    beforeEach(async () => {

        const lecturerRegister =
            await request(app)
                .post("/auth/register")
                .send({
                    name: "John Lecturer",
                    email: "john@gmail.com",
                    password: "lecturer123",
                    role: "Lecturer",
                    employeeId: "LEC001",
                    department: "Computer Engineering"
                });

        lecturerId = lecturerRegister.body.data._id;

        const lecturerLogin =
            await request(app)
                .post("/auth/login")
                .send({
                    email: "john@gmail.com",
                    password: "lecturer123"
                });

        lecturerToken = lecturerLogin.body.data.token;

        const studentRegister =
            await request(app)
                .post("/auth/register")
                .send({
                    name: "Kamal",
                    email: "kamal@gmail.com",
                    password: "student123",
                    role: "Student",
                    studentId: "SE2026001",
                    department: "Computer Engineering"
                });
        studentId = studentRegister.body.data._id;

        const studentLogin =
            await request(app)
                .post("/auth/login")
                .send({
                    email: "kamal@gmail.com",
                    password: "student123"
                });

        const studentToken = studentLogin.body.data.token;
    });



    describe("GET /lecturers/my", () => {

        it("should return lecturer profile", async () => {
            const response =
                await request(app)
                    .get("/lecturers/my")
                    .set("Authorization", `Bearer ${lecturerToken}`)

            expect(response.status)
                .toBe(200);

            expect(response.body.success)
                .toBe(true);

            expect(response.body.data.employeeId)
                .toBe("LEC001");

        });

        it("should reject without token", async () => {

            const response = await request(app)
                .get("/lecturers/my");

            expect(response.status)
                .toBe(401);
        });
    });



    describe("GET /lecturers/my/courses", () => {

        it("should return lecturer teaching courses", async () => {

            await request(app)
                .post("/courses")
                .set(
                    "Authorization",
                    `Bearer ${lecturerToken}`
                )
                .send({
                    courseCode: "CS101",
                    courseName: "Database Systems",
                    department: "Computer Engineering",
                    capacity: 50,
                    lecturerId: lecturerId
                });

            const response =
                await request(app)
                    .get("/lecturers/my/courses")
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    );

            expect(response.status)
                .toBe(200);

            expect(response.body.success)
                .toBe(true);

            expect(Array.isArray(response.body.data))
                .toBe(true);

            expect(response.body.data.length)
                .toBe(1);
        });


        it("should reject without token", async () => {

            const response =
                await request(app)
                    .get("/lecturers/my/courses");

            expect(response.status)
                .toBe(401);

        });
    });



    // // this case falut 
    // studentId = "SE2026001";
    // ///  need to adjest the route after change 
    // describe("GET /students/:studentId", () => {

    //     it("should return student details", async () => {

    //         const response = await request(app)
    //             .get(`/students/${studentId}`)
    //             .set("Authorization", `Bearer ${lecturerToken}`);

    //         expect(response.status)
    //             .toBe(200);

    //         expect(response.body.success)
    //             .toBe(true);

    //         expect(response.body.data.studentId)
    //             .toBe("SE2026001");
    //     });

    //     it("should reject without token", async () => {

    //         const response = await request(app)
    //             .get(
    //                 `/students/${studentId}`
    //             );

    //         expect(response.status)
    //             .toBe(401);
    //     });

    // });

});