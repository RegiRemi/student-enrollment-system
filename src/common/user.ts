import { Document } from "mongoose";

export interface UserDocument extends User, Document {}

export enum UserRole {
    STUDENT = "Student",
    LECTURER = "Lecturer"
}

export interface User {
    name:string;
    email:string;
    password:string;
    role:UserRole;
    studentId?:string;
    department?:string;
    employeeId?:string;
}

