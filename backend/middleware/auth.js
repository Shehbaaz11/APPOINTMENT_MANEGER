import { User } from "../models/userSchema.js";
import { catchAsyncError } from "./catchAsyncError.js";
import ErrorHandler from "./errorMiddleware.js";
import jwt from 'jsonwebtoken'

export const isAuthenticatedAdmin = catchAsyncError(async(req,res,next)=>{
    const token = req.cookies.AdminToken
    if(!token){
        return next(new ErrorHandler("Admin is not Authenticated",400))
    }
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY)

    if(!decode){
        return next(new ErrorHandler("Admin Token is not valid",400))
    }
    //idher wo id aari hai jo jwtsign karte waqt token banane ke time apun ne id diye the user ki yaha wahi decode hori hai
    req.user = await User.findById(decode.id) //req ek Express ka request object hai jo har route/middleware me aata hai.
    //Database se jo user object mila, use req.user me daal do.
    if(req.user.role !== "Admin"){
        return next(new ErrorHandler(`${req.user.role} is not Authenticated`,403))
    }
    next();
})

export const isAuthenticatedPatient = catchAsyncError(async(req,res,next)=>{
    const token = req.cookies.PatientToken
    if(!token){
        return next(new ErrorHandler("Patient is not Authenticated",400))
    }
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY)

    if(!decode){
        return next(new ErrorHandler("Admin Token is not valid",400))
    }
   
    req.user = await User.findById(decode.id)
   
    if(req.user.role !== "Patient"){
        return next(new ErrorHandler(`${req.user.role} is not Authenticated`,403))
    }
    next();
})





export const isAuthenticatedDoctor = catchAsyncError(async(req,res,next)=>{
    const token = req.cookies.DoctorToken;
    
    if(!token){
        return next(new ErrorHandler("Doctor is not Authenticated", 400));
    }
    
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = await User.findById(decode.id);
        
        if(!req.user) {
            return next(new ErrorHandler("Doctor Not Found!", 400));
        }
        
        if(req.user.role !== "Doctor") {
            return next(new ErrorHandler(`${req.user.role} is not authorized for doctor resources!`, 403));
        }
        next();
    } catch (error) {
        return next(new ErrorHandler("Invalid or expired token", 401));
    }
});