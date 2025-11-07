import { isAuthenticatedDoctor } from "../middleware/auth.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddleware.js";
import { Appointment} from "../models/appointmentSchema.js";
import { User } from "../models/userSchema.js";
import { AppointmentFeedback } from "../models/appointmentFeedback.js";

export const postAppointment = catchAsyncError(async (req, res, next) => {


if(!req.body || Object.keys(req.body).length === 0){
  return next(new ErrorHandler("Please Fill Full Form!", 400));
}

  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor_firstName,
    doctor_lastName,
    hasVisited,
    address,
  } = req.body;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phoneNumber ||
    !nic ||
    !dob ||
    !gender ||
    !appointment_date ||
    !department ||
    !doctor_firstName ||
    !doctor_lastName ||
    !address
  ) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  const conflict = await User.find({  //yeh array return karega agar 2 doctor hai toh [{name:doc1},{name:doc2}]
    firstName: doctor_firstName,
    lastName:  doctor_lastName,
    role:"Doctor",
    doctorDepartment:department,
  })

if(conflict.length === 0){
  return next(new ErrorHandler("Doctor not found!", 404));
}

if(conflict.length > 1){  //same naam ke rehge toh error uske liye ha yeh
  return next(new ErrorHandler(" Doctors Conflict! Please Contact Through Email ", 400));
}

const doctorId = conflict[0]._id;
const patientId = req.user._id; //user authenticated hona chahiye

const appointment = await Appointment.create({
  firstName,
    lastName,
    email,
    phoneNumber,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor: {
      firstName: doctor_firstName,
      lastName: doctor_lastName,
    },
    doctorId,
    patientId,
    hasVisited,
    address,
 
})
res.status(200).json({
  success: true,
  appointment,
  message: "Appointment Send!",
})
});

export const getAllAppointment = catchAsyncError(async(req,res,next)=>{
  const allAppointment = await Appointment.find();
   res.status(200).json({
    success:true,
    allAppointment
   })
})

export const updateAppointmentStatus = catchAsyncError(async(req,res,next)=>{
  const {id} = req.params;
  let appointment = await Appointment.findById(id);
  if(!appointment){
    return next(new ErrorHandler(" Appointment are not Found ", 400));
  }
  appointment = await Appointment.findByIdAndUpdate(id,req.body,{
    new:true,
    runValidators:true,
    useFindAndModify:false
  })
   res.status(200).json({
    success:true,
    message:"Appointment are successfully updated",
    appointment
   })
})

export const deleteAppointment = catchAsyncError(async(req,res,next)=>{
  const {id} = req.params;
  let appointment = await Appointment.findById(id);
  if(!appointment){
    return next(new ErrorHandler(" Appointment are not Found ", 400));
  }
  await appointment.deleteOne();
   res.status(200).json({
    success:true,
    message:"Appointment are successfully Deleted"
   })
})//you’re saying:
// why use only req.params method i.e this :id  router paramater wala 
// ➡️ “I want to delete one specific appointment whose unique identifier is id.”

// Here, :id is the route parameter. This is the most common practice because:

// id (often _id from MongoDB or id from SQL) is always unique.

// It’s short and simple (DELETE /appointments/123).

// It clearly tells the server which exact resource to delete.


// Get doctor's appointments
export const getDoctorAppointments = catchAsyncError(async (req, res, next) => {
  const doctorId = req.user._id;
  
  const appointments = await Appointment.find({ doctorId })
      .populate('patientId', 'firstName lastName email phoneNumber')
      .sort({ appointment_date: 1 });

  res.status(200).json({
      success: true,
      appointments,
  });
});

// Doctor submits feedback when completing appointment
export const completeAppointmentWithFeedback = catchAsyncError(async (req, res, next) => {
  const { diagnosis, prescription, followUpDate, remarks } = req.body;
  const appointmentId = req.params.id;
  const doctorId = req.user._id;

  // Validate required fields
  if (!diagnosis || !prescription) {
      return next(new ErrorHandler("Diagnosis and Prescription are required", 400));
  }

  // Find the appointment
  const appointment = await Appointment.findOne({ 
      _id: appointmentId, 
      doctorId: doctorId 
  }).populate('patientId');

  if (!appointment) {
      return next(new ErrorHandler("Appointment not found", 404));
  }

  // Create appointment feedback
  const feedback = await AppointmentFeedback.create({
      appointmentId,
      doctorId,
      patientId: appointment.patientId._id,
      diagnosis,
      prescription,
      followUpDate: followUpDate || null,
      remarks: remarks || "",
      status: "Completed"
  });


  // Update appointment status to Completed
  appointment.status = "Completed";
  await appointment.save();

  res.status(200).json({
      success: true,
      message: "Appointment completed and feedback submitted successfully",
      feedback
  });
});

// Patient views all feedbacks in one list
export const getPatientFeedbacks = catchAsyncError(async (req, res, next) => {
  const patientId = req.user._id;

  const feedbacks = await AppointmentFeedback.find({ patientId })
      .populate('doctorId', 'firstName lastName doctorDepartment docAvatar')
      .populate('appointmentId')
      .sort({ createdAt: -1 });

  res.status(200).json({
      success: true,
      feedbacks
  });
});
