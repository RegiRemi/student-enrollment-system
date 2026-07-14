import request from "supertest";
import app from "../../src/app";


describe("Student E2E Tests", () => {

    let token: string;

    beforeEach(async () => {

        await request(app)
            .post("/auth/register")
            .send({
                name: "Kamal",
                email: "kamal.student@gmail.com",
                password: "student123",
                role: "Student",
                studentId: "SE2026001",
                department: "Computer Engineering"
            });


        const loginResponse = await request(app)
            .post("/auth/login")
            .send({
                email: "kamal.student@gmail.com",
                password: "student123"
            });

        token = loginResponse.body.data.token;

    });


    describe("GET /students/my", () => {

        it("should return student profile", async () => {

            const response = await request(app)
                .get("/students/my")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.studentId).toBe("SE2026001");
            expect(response.body.data.department).toBe("Computer Engineering");
        });



        it("should not allow access without token", async () => {

            const response = await request(app)
                .get("/students/me");

            expect(response.status)
                .toBe(401);
        });
    });

    describe("GET /enrollments/students/my/courses", () => {

        it("should return student's enrolled courses", async () => {
            const response = await request(app)
                .get("/enrollments/students/my/courses")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status)
                .toBe(200);

            expect(response.body.success)
                .toBe(true);

            expect(Array.isArray(response.body.data))
                .toBe(true);
        });


        it("should reject without authentication", async () => {

            const response = await request(app)
                .get("/enrollments/students/my/courses");

            expect(response.status)
                .toBe(401);
        });
    });

});