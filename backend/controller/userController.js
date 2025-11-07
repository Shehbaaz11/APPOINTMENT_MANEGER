import { User } from "../models/userSchema.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddleware.js";

import { generateToken } from "../utils/jwtToken.js";

import cloudinary from "cloudinary";

export const patientRegister = catchAsyncError(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    password,
    role,
  } = req.body;
  if (
    !firstName ||
    !lastName ||
    !email ||
    !phoneNumber ||
    !nic ||
    !dob ||
    !gender ||
    !password ||
    !role
  ) {
    return next(new ErrorHandler("Please Fill Up Entire Form", 400));
  }
  let user = await User.findOne({ email });
  if (user) {
    return next(new ErrorHandler("This Email Already Exist Please try another", 400));
  }

 user = await User.create({
    firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    password,
    role,
  });
  generateToken(user, "User Registered!", 200, res);
  res.status(200).json({
    success: true,
    message: "User Register Successfully", //yeh client ko dikhega aagar koi b err nhi aaya toh aur catchasynError automatic end hojayega
  });
});


export const login = catchAsyncError(async (req, res, next) => {
  const { email, password, confirmPassword, role } = req.body;
  if (!email || !password || !confirmPassword ) {
    return next(new ErrorHandler("Please Provide All details!", 400));
  }
  if (password !== confirmPassword) {
    return next(
      new ErrorHandler("Password And ConfirmPassword are not matched", 400)
    );
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid passsword or Email", 400));
  }
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new ErrorHandler("Invalid passsword or Email", 400));
  }
  if (role !== user.role) {
    return next(
      new ErrorHandler(`${role} with this detail are not found`, 400)
    );
  }
  generateToken(user, ` ${user.role} Logged in successfully` , 200, res); //token ke liye
});


export const addNewadmin = catchAsyncError(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    password,
  } = req.body;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phoneNumber ||
    !nic ||
    !dob ||
    !gender ||
    !password
  ) {
    return next(new ErrorHandler("Please Fill Up Entire Form", 400));
  }

  const IsRegistered = await User.findOne({ email });

  if (IsRegistered) {
    return next(
      new ErrorHandler(
        `${IsRegistered.role} with this Email is Already Exists !`
      )
    );
  }
  const admin = await User.create({
    firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    password,
    role: "Admin",
  });
  res.status(200).json({
    success: true,
    message: "New Admin Registered Successfully",
    admin
  });
});


export const addNewDoctor = catchAsyncError(async(req,res,next)=>{  //jab hum express me file-upload karte toh req.files ke usme aata hai
  if(!req.files || Object.keys(req.files).length === 0){
    return next(new ErrorHandler("Doctor Avatar are Required!", 400));
  }
  
  const {docAvatar} = req.files;

  const allowFormats = ["image/png","image/jpeg","image/webp"];

  if(!allowFormats.includes(docAvatar.mimetype)){
    return next(new ErrorHandler("File Format not supported !", 400));
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    return next(new ErrorHandler("Please Provide full details!", 400));
  }


 const {
  firstName,
  lastName,
  email,
  phoneNumber,
  nic,
  dob,
  gender,
  password,
  doctorDepartment
  
  } = req.body;
 
  
  if(!firstName ||
    !lastName||
    !email||
    !phoneNumber||
    !nic||
    !dob||
    !gender||
    !password||
    !doctorDepartment 
  ){
       
      return next(new ErrorHandler("Please Provide full details --------- !", 400));
    }

    const isRegistered = await User.findOne({email});
    if(isRegistered){
      return next(new ErrorHandler(`${isRegistered.role}Doctor already registered with this email!`, 400));
    }

    const cloudinaryResponse = await cloudinary.uploader.upload( //cloudinary.uploader.upload() → ye method file ko cloudinary server par upload karta hai.
      docAvatar.tempFilePath  //jab tu file receive karta hai (express-fileupload ya similar package se), wo ek temporary folder me store hoti hai. Ye uska path hai.
    );
    console.log(cloudinaryResponse)
    if(!cloudinaryResponse || cloudinaryResponse.error){
      console.error("Cloudinary Error",cloudinaryResponse.error || "Unknown Cloudinary Error")
    }
    const doctor = await User.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      nic,
      dob,
      gender,
      password,
      doctorDepartment,
      role:"Doctor",
      docAvatar:{
        public_id:cloudinaryResponse.public_id,
        url:cloudinaryResponse.secure_url,
      }
    })

    res.status(200).json({
      success:true,
      message:" New doctor is registered successfully",
      doctor
    })
})








///YAHA SE GET REQ SHURU

export const getAllDoctor = catchAsyncError(async (req, res, next) => {
  const doctors = await User.find({ role: "Doctor" });
  res.status(200).json({
    success: true,
    doctors,
  });
});

export const getAllUserDetail = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  console.log("Get user backend :-",user)
  res.status(200).json({
    success: true,
    user,
  });
});

// LOGOUT WALA

export const logoutAdmin = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("AdminToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })

    .json({
      success: true,
      message: "Admin Logged Out Successfully",
    });
});

export const logoutPatient = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("PatientToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })

    .json({
      success: true,
      message: "User Logged Out Successfully",
    });
});

export const logoutDoctor = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("DoctorToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })

    .json({
      success: true,
      message: "Doctor Logged Out Successfully",
    });
});


//









// firstName,
// lastName,
// email,
// phoneNumber,
// nic,
// dob,
// gender,
// password,
// role
