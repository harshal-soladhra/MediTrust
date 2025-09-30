const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    experience: {
      type: Number,
      default: 0, // years of experience
    },
    phone: {
      type: String,
    },
    hospital: {
      type: String,
    },
    address:{
        type: String,
    }
  },
  { timestamps: true }
);

const DoctorModel = mongoose.model("Doctor", doctorSchema);

module.exports = DoctorModel;
