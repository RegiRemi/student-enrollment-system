import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

export const validationMiddleware = (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse({
            body: req.body,
            params: req.params,
            query: req.query
        });
        next();

    } catch (error) {
        next(error);
    }

};