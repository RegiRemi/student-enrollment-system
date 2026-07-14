import request from "supertest";
import app from "../../src/app";


describe("Course E2E Tests", () => {

    let lecturerToken: string;
    let courseId: string;


    beforeEach(async () => {

        // Create lecturer
        await request(app)
            .post("/auth/register")
            .send({
                name: "John Lecturer",
                email: "lecturer@gmail.com",
                password: "123456",
                role: "Lecturer",
                employeeId: "LEC001",
                department: "Computer Engineering"
            });


        const login =
            await request(app)
                .post("/auth/login")
                .send({
                    email: "lecturer@gmail.com",
                    password: "123456"
                });


        lecturerToken = login.body.data.token;

    });



    describe("POST /courses", () => {


        it("should create course successfully", async () => {


            const response =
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
                        capacity: 50

                    });


            courseId = response.body.data._id;


            expect(response.status)
                .toBe(201);


            expect(response.body.success)
                .toBe(true);


            expect(response.body.data.courseCode)
                .toBe("CS101");

        });



        it("should reject duplicate course code", async () => {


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
                    capacity: 50

                });



            const response =
                await request(app)
                    .post("/courses")
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    )
                    .send({

                        courseCode: "CS101",
                        courseName: "Operating System",
                        department: "Computer Engineering",
                        capacity: 40

                    });


            expect(response.status)
                .toBe(409);


        });


    });



    describe("GET /courses", () => {


        it("should return all courses", async () => {

            await request(app)
                .post("/courses")
                .set(
                    "Authorization",
                    `Bearer ${lecturerToken}`
                )
                .send({
                    courseCode: "CS102",
                    courseName: "Software Engineering",
                    department: "Computer Engineering",
                    capacity: 40

                });




            const response =
                await request(app)
                    .get("/courses")
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    );


            expect(response.status)
                .toBe(200);


            expect(
                Array.isArray(response.body.data)
            )
                .toBe(true);


        });


    });



    describe("DELETE /courses/:id", () => {


        it("should delete course", async () => {


            const create =
                await request(app)
                    .post("/courses")
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    )
                    .send({

                        courseCode: "CS103",
                        courseName: "Networks",
                        department: "Computer Engineering",
                        capacity: 30

                    });


            courseId = create.body.data._id;



            const response =
                await request(app)
                    .delete(`/courses/${courseId}`)
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    );


            expect(response.status)
                .toBe(200);



        });


    });

    describe("PUT /courses/:id", () => {

        let courseId: string;


        beforeEach(async () => {

            const response =
                await request(app)
                    .post("/courses")
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    )
                    .send({
                        courseCode: "CS103",
                        courseName: "Database Management",
                        department: "Computer Engineering",
                        capacity: 40
                    });


            courseId = response.body.data._id;

        });



        it("should update course successfully", async () => {

            const response =
                await request(app)
                    .put(`/courses/${courseId}`)
                    .set(
                        "Authorization",
                        `Bearer ${lecturerToken}`
                    )
                    .send({
                        courseName: "Advanced Database Systems",
                        capacity: 60
                    });



            expect(response.status)
                .toBe(200);


            expect(response.body.success)
                .toBe(true);


            expect(response.body.data.courseName)
                .toBe("Advanced Database Systems");


            expect(response.body.data.capacity)
                .toBe(60);

        });
    });



});