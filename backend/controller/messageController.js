import { Message } from "../models/messageSchema.js";
import {catchAsyncError} from "../middleware/catchAsyncError.js"

import ErrorHandler, {errorMiddleware} from '../middleware/errorMiddleware.js'
export const sendMessage =  catchAsyncError(async(req, res, next) => {
  const { firstName, lastName, email, phoneNumber, message } = req.body;
console.log(req.body);
  if (!firstName || !lastName || !email || !phoneNumber || !message) {
   return next(new ErrorHandler("Please Fill Up The Entire Form",400));
  }

  await Message.create({    
    firstName,
    lastName,
    email,
    phoneNumber,
    message,
  });
  res.status(200).json({
    success: true,
    message: "Message Send Successfully",
  });
})

export const getAllMessages = catchAsyncError(async(req,res,next)=>{

  const messages = await Message.find();
   return res.status(200).json({
    success:true,
     messages
   })
})
