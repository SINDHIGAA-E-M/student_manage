import express from "express";//routing
import helmet from "helmet";//security for backend
import errorHandler from "./middleware/errorHandler.js";//error handler middleware
import studentRouter from "./route/studentRouter.js";
import cors from "cors";//cross origin resource sharing
import cookieParser from "cookie-parser"
import aiRouter from "./route/aiRouter.js";
const app = express();
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));


//read json data from the request body
app.use(express.json());
app.use(cookieParser());


//adding security headers to the backend
app.use(helmet());
app.use("/api/students",studentRouter);
app.use("/api/", aiRouter);       

//simple api route
app.get("/api/student",(req,res)=>{

    res.status(200).json({message: "Hello, Students!"});
});
app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"));
})
app.get("/health",(req,res) => {
    res.status(200).json({
        success:true,
        message:"BAckend is running"
    });
});

//error handling middleware
app.use(errorHandler);

export default app;