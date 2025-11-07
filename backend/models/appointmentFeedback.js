import mongoose from 'mongoose';

const appointmentFeedbackSchema = new mongoose.Schema({
    appointmentId: {
        type: mongoose.Schema.ObjectId,
        ref: "Appointment",
        required: true
    },
    doctorId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    patientId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    diagnosis: {
        type: String,
        required: [true, "Diagnosis is required"]
    },
    prescription: {
        type: String,
        required: [true, "Prescription is required"]
    },
    followUpDate: {
        type: Date
    },
    remarks: {
        type: String
    },
    status: {
        type: String,
        enum: ["Scheduled", "Completed"],
        default: "Scheduled"
    }
}, { timestamps: true });

export const AppointmentFeedback = mongoose.model("AppointmentFeedback", appointmentFeedbackSchema);