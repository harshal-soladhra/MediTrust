// src/pages/auth/DoctorRegister.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import "../../index.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

const DoctorRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    hospital: "",
    address: "",
    experience: "",
  });
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE}/api/auth/doctor/register`,
        formData,
        { withCredentials: true }
      );

      if (res.status === 201 || res.status === 200) {
        setPopup(true);
        setTimeout(() => {
          setPopup(false);
          navigate("/"); // redirect home
        }, 1600);
      } else {
        setError(res.data?.message || "Unexpected response from server");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-6xl">
        {/* Left - Registration Form */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-10 py-12 bg-gradient-to-br from-blue-50 to-white"
        >
          <h1 className="text-3xl font-bold text-blue-600 mb-2">MediTrust</h1>
          <p className="text-gray-500 mb-8">Register as a Doctor</p>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1 - Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Full Name"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
            </div>

            {/* Row 2 - Password + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Password"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
            </div>

            {/* Row 3 - Hospital + Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="hospital"
                value={formData.hospital}
                onChange={handleChange}
                placeholder="Hospital Name"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Years of Experience"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
              />
            </div>

            {/* Row 4 - Full width address */}
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Clinic/Hospital Address"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
            ></textarea>

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading ? "Registering..." : "Register"}
            </motion.button>
          </form>


          <p className="text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/doctor/login")}
              className="text-blue-600 font-medium cursor-pointer"
            >
              Sign In
            </span>
          </p>
        </motion.div>

        {/* Right - Image & Floating Cards */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-400 p-6"
        >
          <div className="relative">
            <img
              src="/images/3-register.jpg"
              alt="Doctor"
              className="rounded-2xl shadow-lg w-[320px] h-[420px] object-cover"
            />

            {/* Floating Card 1 */}
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-8 -left-16 bg-white shadow-lg px-4 py-3 rounded-xl"
            >
              <p className="text-gray-600 text-sm">🏥 Join MediTrust Doctors</p>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-8 -right-16 bg-white shadow-lg px-4 py-3 rounded-xl"
            >
              <p className="text-gray-600 text-sm font-medium">
                10K+ Verified Doctors
              </p>
              <div className="flex mt-1">
                <img
                  src="https://randomuser.me/api/portraits/men/5.jpg"
                  alt="user"
                  className="w-6 h-6 rounded-full border"
                />
                <img
                  src="https://randomuser.me/api/portraits/women/6.jpg"
                  alt="user"
                  className="w-6 h-6 rounded-full border -ml-2"
                />
                <img
                  src="https://randomuser.me/api/portraits/men/7.jpg"
                  alt="user"
                  className="w-6 h-6 rounded-full border -ml-2"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Success Popup */}
      {popup && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-5 right-5 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg"
        >
          ✅ Doctor Registered Successfully!
        </motion.div>
      )}
    </div>
  );
};

export default DoctorRegister;
