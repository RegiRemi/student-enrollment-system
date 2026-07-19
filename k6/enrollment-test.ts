import http from "k6/http";
import { check } from "k6";


const tokens: string[] = [
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNWNjM2QyMTQzYzcwYjRlZTQ3YzZkNiIsInJvbGUiOiJTdHVkZW50IiwiaWF0IjoxNzg0NDY0MzM4LCJleHAiOjE3ODUwNjkxMzh9.osS0GUrih7mbe8iIDPLI9NLQUuLont7dLIKH563_3A8",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNWNjM2MyMTQzYzcwYjRlZTQ3YzZkNCIsInJvbGUiOiJTdHVkZW50IiwiaWF0IjoxNzg0NDY0Mzk4LCJleHAiOjE3ODUwNjkxOTh9.sLrMnXsvZJw4xQrtmt5eQBmuvFscj3HsnsMHxL9hv4o",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNThlODQ3NDQ4NWUxZjZmMzY4ZTM2ZCIsInJvbGUiOiJTdHVkZW50IiwiaWF0IjoxNzg0NDY0NDQwLCJleHAiOjE3ODUwNjkyNDB9.NF0-0mDU6QbOcM68ZyP5Rit8CB7dT0lx4QR_z5QOfdM"
];


export const options = {
    vus: 3,
    iterations: 3
};


export default function (): void {

    const token: string = tokens[__VU - 1];

    const payload = JSON.stringify({
        courseId: "6a58e8f84485e1f6f368e373"
    });

    const params = {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    };

    const response = http.post(
        "http://localhost:3000/enrollments",
        payload,
        params
    );

    check(response, {
        "Enrollment response is valid": (res) => res.status === 201 || res.status === 400

    });
    
    console.log(
        `Virtual User ${__VU} Response: ${response.status}`
    );

}