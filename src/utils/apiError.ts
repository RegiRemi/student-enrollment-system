import { HttpStatus } from "../common/httpStatus";

export class ApiError extends Error {

    public statusCode: HttpStatus;
    public success: boolean;

    constructor(statusCode: HttpStatus, message: string) {
        super(message);
        this.statusCode = statusCode;
        this.success = false;
        Error.captureStackTrace(this, this.constructor);
    }
}