import express, { Express, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./middleware/error.middleware";
import { notFoundHandler } from "./middleware/notFound.middleware";
import authRoutes from './routes/auth.route'
import studentRoutes from './routes/student.route'
import lecturerRoutes from "./routes/lecture.route";
import enrollmentRoutes from "./routes/enrollment.route";
import courseRouter from "./routes/course.route";
import { HttpStatus } from "./common/httpStatus";
import { ApiResponse } from "./utils/apiResponse";
import { messageHelper } from "./common/message.helper";
import { CommonMessages } from "./common/messages";



const app: Express = express();
const helper = new messageHelper()

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/auth', authRoutes)
app.use('/students', studentRoutes)
app.use('/lecturers', lecturerRoutes)
app.use('/courses', courseRouter)
app.use('/enrollments', enrollmentRoutes)

app.get("/health", (res: Response) => {
    res.status(HttpStatus.OK).json(
        new ApiResponse(true, HttpStatus.OK, CommonMessages.API_RUNNING)
    );
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;