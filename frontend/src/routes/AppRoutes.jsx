// src/AppRoutes.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PatientRegister from '../pages/auth/PatientRegister';
import PatientLogin from "../pages/auth/PatientLogin";
import DoctorRegister from '../pages/auth/DoctorRegister';
import DoctorLogin from '../pages/auth/DoctorLogin';



function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/patient/register" element={<PatientRegister />} />
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="*" element={<div>404 Not Found</div>} />
        

      </Routes>
    </Router>
  );
}

export default AppRoutes;