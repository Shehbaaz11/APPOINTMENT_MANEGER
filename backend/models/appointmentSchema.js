import mongoose from 'mongoose';
import validator from 'validator';

const appointmentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: [3, "At least three characters required for first name"]
    },
    lastName: {
        type: String,
        required: true,
        minlength: [3, "At least three characters required for last name"]
    },
    email: {
        type: String,
        required: true,
        validate: [validator.isEmail, "Valid email required"],
    },
    phoneNumber: {
        type: String,
        required: true,
        minlength: [10, "10 digits exactly required for phone number"],
        maxlength: [10, "10 digits required for phone number"]
    },
    nic: {
        type: String,
        required: true,
        minlength: [5, "NIC must contain at least 5 characters"],
        maxlength: [10, "NIC must contain maximum 10 characters"]
    },
    dob: {
        type: Date,
        required: [true, "DOB is required"]
    },
    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female"]
    },
    appointment_date: {
        type: String,
        required: [true, "Appointment Date is Required"]
    },
    department: {
        type: String,
        required: [true, "Department Name is required"]
    },
    doctor: {
        firstName: {
            type: String,
            required: [true, "Doctor Name Is Required!"]
        },
        lastName: {
            type: String,
            required: [true, "Doctor Name Is Required!"]
        }
    },
    hasVisited: {
        type: Boolean,
        default: false
    },
    doctorId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: [true, "Doctor Id Is Invalid!"], // Changed to false - doctor is assigned later by admin
    },
    patientId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    address: {
        type: String,
        required: [true, "Address is Required"]
    },
    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected","Completed"],
        default: "Pending",
    },
}, { timestamps: true });

export const Appointment = mongoose.model("Appointment", appointmentSchema);