import request from "supertest";
import app from "../../src/app";


describe("Enrollment E2E Tests", () => {

    let lecturerToken: string;
    let studentToken: string;
    let studentToken2: string;
    let courseId: string;


    beforeEach(async () => {


        // Create Lecturer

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


        const lecturerLogin =
            await request(app)
                .post("/auth/login")
                .send({
                    email: "lecturer@gmail.com",
                    password: "123456"
                });


        lecturerToken =
            lecturerLogin.body.data.token;



        // Create Course

        const course =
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
                    capacity: 1

                });


        courseId =
            course.body.data._id;




        // Create Student 1

        await request(app)
            .post("/auth/register")
            .send({

                name:"Kamal",
                email:"kamal@gmail.com",
                password:"123456",
                role:"Student",
                studentId:"SE001",
                department:"Computer Engineering"

            });



        const studentLogin =
            await request(app)
                .post("/auth/login")
                .send({

                    email:"kamal@gmail.com",
                    password:"123456"

                });



        studentToken =
            studentLogin.body.data.token;



        // Create Student 2

        await request(app)
            .post("/auth/register")
            .send({

                name:"Nimal",
                email:"nimal@gmail.com",
                password:"123456",
                role:"Student",
                studentId:"SE002",
                department:"Computer Engineering"

            });



        const studentLogin2 =
            await request(app)
                .post("/auth/login")
                .send({

                    email:"nimal@gmail.com",
                    password:"123456"

                });



        studentToken2 =
            studentLogin2.body.data.token;


    });



    describe("POST /enrollments",()=>{


        it("should enroll student successfully", async()=>{


            const response =
                await request(app)
                    .post("/enrollments")
                    .set(
                        "Authorization",
                        `Bearer ${studentToken}`
                    )
                    .send({

                        courseId

                    });



            expect(response.status)
                .toBe(201);



            expect(response.body.success)
                .toBe(true);


        });




        it("should prevent duplicate enrollment", async()=>{


            await request(app)
                .post("/enrollments")
                .set(
                    "Authorization",
                    `Bearer ${studentToken}`
                )
                .send({
                    courseId
                });



            const response =
                await request(app)
                    .post("/enrollments")
                    .set(
                        "Authorization",
                        `Bearer ${studentToken}`
                    )
                    .send({
                        courseId
                    });



            expect(response.status)
                .toBe(409);



        });




        it("should reject enrollment when course capacity is full", async()=>{


            // First student enroll

            await request(app)
                .post("/enrollments")
                .set(
                    "Authorization",
                    `Bearer ${studentToken}`
                )
                .send({
                    courseId
                });



            // Second student tries

            const response =
                await request(app)
                    .post("/enrollments")
                    .set(
                        "Authorization",
                        `Bearer ${studentToken2}`
                    )
                    .send({
                        courseId
                    });



            expect(response.status)
                .toBe(400);



        });




        it("should reject enrollment without token", async()=>{


            const response =
                await request(app)
                    .post("/enrollments")
                    .send({

                        courseId

                    });



            expect(response.status)
                .toBe(401);


        });


    });





    describe("GET /enrollments/students/my/courses",()=>{


        it("should return student enrolled courses",async()=>{


            await request(app)
                .post("/enrollments")
                .set(
                    "Authorization",
                    `Bearer ${studentToken}`
                )
                .send({
                    courseId
                });



            const response =
                await request(app)
                    .get("/enrollments/students/my/courses")
                    .set(
                        "Authorization",
                        `Bearer ${studentToken}`
                    );



            expect(response.status)
                .toBe(200);



            expect(
                Array.isArray(response.body.data)
            )
            .toBe(true);



        });



    });




    describe("GET /enrollments/lecturers/:courseId/students",()=>{


        it("should return students enrolled in course",async()=>{


            await request(app)
                .post("/enrollments")
                .set(
                    "Authorization",
                    `Bearer ${studentToken}`
                )
                .send({
                    courseId
                });



            const response =
                await request(app)
                    .get(`/enrollments/lecturers/${courseId}/students`)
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



});