import express from 'express';
import cors from 'cors'
const app = express();
import {config} from 'dotenv'
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import {dbConnection} from './database/dbConnection.js'
import messageRouter from './router/messageRouter.js'
import {errorMiddleware} from './middleware/errorMiddleware.js'

import appointmentRouter from "./router/appointmentRouter.js"

import Userrouter from './router/userRouter.js';

config({path:"./config/config.env"}) //You’re telling dotenv to load environment variables from ./config/config.env instead of the default .env file. for port

app.use(cors({ //connect to backend with frontend
   origin:[process.env.FRONTEND_URL,process.env.DASHBOARD_URL],
   methods:["GET","POST","PUT","DELETE"],
   credentials:true,
}));


//middleware
app.use(cookieParser()); // cookie-parser makes cookies easy to access inside Express by converting them into an object (req.cookies).
app.use(express.json()) //req.boody ke json form me milega data
app.use(express.urlencoded({ extended: true })) ; // yeh form ka data raw format se object se form me krta hai aur req.boy ko dedeta hai
app.use(fileUpload({ 
    useTempFiles:true, //By default, uploaded files are kept in memory (RAM) until saved. If files are large, that can crash your server.
    //With useTempFiles: true, the files are written to temporary files on disk instead of memory.
    tempFileDir:"/tmp/",  //Defines the folder location where those temporary files will be stored.
}))


dbConnection();

app.use("/api/v1/message",messageRouter);
app.use("/api/v1/user",Userrouter);
app.use("/api/v1/appointment",appointmentRouter);

app.get("/ping", (req, res) => {
    res.send("Server is alive 🚀");
  });

app.use(errorMiddleware);

export default app;