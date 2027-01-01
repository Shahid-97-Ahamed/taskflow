import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { userRouter } from "./modules/users/user.route";

export const app = express();

const corsOption = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOption));
app.use(cookieParser());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	});
});

app.use("/api/user", userRouter);
