import { UserRole } from "./user";


export interface RegisterDTO {

    name:string;

    email:string;

    password:string;

    role:UserRole;


    studentId?:string;

    employeeId?:string;

    department?:string;

    year?:number;
}