const DoctorModel = require("../models/doctor.model")
const PatientModel = require("../models/patient.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// auth middleware

async function authDoctorModelMiddleware(req, res, next) {

    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized please login first"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const doctor = await DoctorModel.findById(decoded.id);
        if(!doctor){
            return res.status(401).json({
                message:"Unauthorized please login first"
            })
        }
        req.doctor = doctor;
        next();
    } catch (error) {
        return res.status(401).json({
            message:"Unauthorized please login first"
        })
    }
}

async function authPatientModelMiddleware(req, res, next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized please login first"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const patient = await PatientModel.findById(decoded.id);

        if(!patient){
            return res.status(401).json({
                message:"Unauthorized please login first"
            })
        }
        req.patient = patient;
        next();

    } catch(error){
        return res.status(401).json({
            message:"invalid token"
        })
    }
}

module.exports={
    authDoctorModelMiddleware,
    authPatientModelMiddleware
}