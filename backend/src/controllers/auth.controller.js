const bcrypt= require("bcryptjs");
const jwt = require("jsonwebtoken");
const PatientModel = require("../models/patient.model");
const DoctorModel = require("../models/doctor.model");

// REGISTER PATIENT
async function registerPatient(req, res) {
  try {
    const { fullname, email, password } = req.body;

    const isPatientAlreadyExists = await PatientModel.findOne({ email });
    if (isPatientAlreadyExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const patient = await PatientModel.create({
      fullname,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: patient._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true, secure: false });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: patient._id,
        fullname: patient.fullname,
        email: patient.email,
      },
    });
  } catch (err) {
    console.error("❌ Error in registerUser:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// LOGIN PATIENT
async function loginPatient(req,res){
    

    const {email,password}= req.body;

    const patient = await PatientModel.findOne({email});
    if(!patient){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordValid= await bcrypt.compare(password,patient.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token= jwt.sign(
        {id:patient._id},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    );
    res.cookie("token",token,{httpOnly:true,secure:false});

    res.status(200).json({
        message:"User logged in successfully",
        patient:{
            id:patient._id,
            fullname:patient.fullname,
            email:patient.email,
        }
    })
}

// LOGOUT PATIENT
async function logoutPatient(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out successfully"
    })
}

// DOCTOR AUTH CONTROLLERS

// REGISTER DOCTOR
async function registerDoctor(req,res){

    try {
    const { name, email, password,experience,phone,hospital,address } = req.body;

    const isDoctorAlreadyExists = await DoctorModel.findOne({ email });
    if (isDoctorAlreadyExists) {
      return res.status(400).json({
        message: "Doctor is already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await DoctorModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      experience,
      hospital
    });

    const token = jwt.sign(
      { id: doctor._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true, secure: false });

    res.status(201).json({
      message: "doctor registered successfully",
      user: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
      },
    });
  } catch (err) {
    console.error("❌ Error in registerUser:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// LOGIN DOCTOR
async function loginDoctor(req,res){

    const {email,password}= req.body;

    const doctor = await DoctorModel.findOne({email});
    if(!doctor){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordValid= await bcrypt.compare(password,doctor.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token= jwt.sign(
        {id:doctor._id},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    );
    res.cookie("token",token,{httpOnly:true,secure:false});

    res.status(200).json({
        message:"Doctor logged in successfully",
        user:{
            id:doctor._id,
            name:doctor.name,
            email:doctor.email,
            // phone:doctor.phone,
            // address:doctor.address,
            // experience:doctor.experience,
            // hospital:doctor.hospital
        }
    })
}

// LOGOUT DOCTOR
async function logoutDoctor(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"Doctor logged out successfully"
    })
}

module.exports={
    registerPatient,
    loginPatient,
    logoutPatient,
    registerDoctor,
    loginDoctor,
    logoutDoctor
}