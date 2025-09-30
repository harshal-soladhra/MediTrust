const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

//paisent auth apis
router.post('/patient/register',authController.registerPatient)
router.post('/patient/login',authController.loginPatient)
router.get('/patient/logout',authController.logoutPatient)

//food partner auth apis
router.post('/doctor/register',authController.registerDoctor)
router.post('/doctor/login',authController.loginDoctor)
router.get('/doctor/logout',authController.logoutDoctor)

module.exports = router;