import request from "supertest";
import app from "../../src/app";


describe("Auth API E2E",()=>{

    it("should register student", async()=>{
        const response = await request(app)
            .post("/auth/register")
            .send({
                name:"Kamal",
                email:"kamal@gmail.com",
                password:"student123",
                role:"Student",
                studentId:"SE2026001",
                department:"Computer Engineering"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
    });


    it("should login user", async()=>{

        await request(app)
        .post("/auth/register")
        .send({
            name:"Kamal",
            email:"kamal@gmail.com",
            password:"student123",
            role:"Student",
            studentId:"SE2026001",
            department:"Computer Engineering"
        });

        const response = await request(app)
        .post("/auth/login")
        .send({
            email:"kamal@gmail.com",
            password:"student123"
        });


        expect(response.statusCode).toBe(200);
        expect(response.body.data.token).toBeDefined();

    });

});