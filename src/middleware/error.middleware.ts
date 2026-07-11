import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";
import { HttpStatus } from "../common/httpStatus";
import log from '../utils/logger'
import { ZodError } from "zod";
import mongoose from "mongoose";

type ErrorType = Error | ApiError | ZodError

export const errorHandler = (err: ErrorType, req: Request, res: Response, next: NextFunction): void => {

  log.error({
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl
  });

  if (err instanceof ZodError) {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: HttpStatus.BAD_REQUEST,
      message: "Validation failed",
      errors: err.issues.map(issue => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
    return;
  }


  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      statusCode: err.statusCode,
      message: err.message
    });
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: HttpStatus.BAD_REQUEST,
      message: "Invalid ID format",
    });
  }

  res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
    success: false,
    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    message: "Internal Server Error"
  });
};