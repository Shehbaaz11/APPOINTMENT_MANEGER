import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minlength: [3, "atleast three charcter required"],
  },
  lastName: {
    type: String,
    required: true,
    minlength: [3, "atleast three charcter required"],
  },
  email: {
    type: String,
    required: true,
    validate: [validator.isEmail, "valid email occured"],
  },
  phoneNumber: {
    type: String,
    required: true,
    minlength: [10, "10 number exact required"],
    maxlength: [10, "10 number required for registering phoneNumber"],
  },
  nic: {
    type: String,
    required: true,
    minlength: [5, "NIC must contain Exact 5 charcter"],
    maxlength: [5, "NIC must contain Exact 5 charcter"],
  },
  dob: {
    type: Date,
    required: [true, "DOB is required"],
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  password: {
    type: String,
    minlength: [5, "Password must contain atleast 5 charcters !"],
    required: true,
    select: false,
  },
  role: {
    type: String,
    required: true,
    enum: ["Admin", "Patient", "Doctor"],
  },
  

  doctorDepartment: {
    type: String,
    required: function () {
        return this.role === "Doctor";
      }
  },
  docAvatar: {
    public_id: String,
    url: String,
  },
});
//userSchema ek middleware hai and this represent user object
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  this.password = await bcrypt.hash(this.password, 10); //hashpassword
});
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.generateJsonWebToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};

export const User = mongoose.model("User", userSchema);
