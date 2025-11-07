import express from 'express'
import { completeAppointmentWithFeedback, deleteAppointment, getAllAppointment, getDoctorAppointments, getPatientFeedbacks, postAppointment, updateAppointmentStatus } from '../controller/appointmentController.js';
import { isAuthenticatedAdmin, isAuthenticatedDoctor, isAuthenticatedPatient } from '../middleware/auth.js';


const router = express.Router();

router.post("/send/appointment",isAuthenticatedPatient,postAppointment)
router.get("/patient/feedbacks", isAuthenticatedPatient, getPatientFeedbacks);  //feedback complete wala patience side


router.get("/getall/appointment",isAuthenticatedAdmin,getAllAppointment)
router.put("/update/appointment/:id",isAuthenticatedAdmin,updateAppointmentStatus)
router.delete("/delete/appointment/:id",isAuthenticatedAdmin,deleteAppointment)

// Doctor routes
router.get("/doctor/appointments", isAuthenticatedDoctor, getDoctorAppointments);
router.put("/doctor/appointment/:id/complete", isAuthenticatedDoctor, completeAppointmentWithFeedback);  //doctor side

export default router;