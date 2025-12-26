import express from "express";
import { config } from "dotenv";

config({ path: "./config/config.env" });

import { dbConnection } from "./database/dbConnection.js";

import cookieParser from "cookie-parser";
import cors from "cors";
import fileUpload from "express-fileupload";
import { errorMiddleware } from "./middlewares/error.js";
import messageRouter from "./router/messageRouter.js";
import userRouter from "./router/userRouter.js";
import appointmentRouter from "./router/appointmentRouter.js";

const app = express();

// 3rd step mein hum apne config ko setup karte hai

app.use(
    cors({
        origin: [process.env.FRONTEND_URL, process.env.DASHBOARD_URL],
        method: ["GET", "POST", "DELETE", "PUT"],
        credentials: true,
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// 4th mein cors middleware

app.use(cookieParser());
// 5th  cookie ko parse karne ke liye ye middleware
app.use(express.json());
// 6 mein json ko parse karne ke liye middleware
app.use(express.urlencoded({ extended: true }));
// 7 extended true isliye likha gaya taki date jaise data ko bhe easily recognise kiya ja sake.

app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: "/tmp/",
    })
);

// 8 ye middleware file ko upload karne ke liye hai
app.use("/api/v1/message", messageRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/appointment", appointmentRouter);

dbConnection();
// 9 th === mein hamne jo db connection vanaya tha use call kardenge yha to check ke mongoose ne database connect kardiya hai ya nahi

app.use(errorMiddleware);
export default app;

// 10TH MEIN CLOUDINARLY KI KEYS .ENV MEI LAGAYI HAI

// SERVER.JS MEIN JAAO 11 KE LIYE
