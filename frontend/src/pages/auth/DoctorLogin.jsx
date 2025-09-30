import axios from "axios";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { motion } from "framer-motion";
// import doctorImg from "../../assets/images/doctor-login.jpeg"; // ✅ update image path

const DoctorLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ COMPLETE LOGIN FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/doctor/login",
        {
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true } // ✅ sends cookies for JWT
      );

      // ✅ Success
      setLoading(false);
      alert("Doctor Logged In Successfully!");
      console.log("Login Response:", response.data);

      // redirect after login
      navigate("/"); // change route as per your app
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-10">
      <div className="flex bg-white shadow-2xl rounded-2xl overflow-hidden max-w-5xl w-full">
        {/* Left: Login Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 p-10"
        >
          <h2 className="text-3xl font-bold text-blue-600 mb-8">Doctor Login</h2>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email Address"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
            />

            {/* Password */}
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
            />

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </motion.button>
          </form>

          {/* Footer link */}
          <p className="text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <a href="/doctor-register" className="text-blue-600 hover:underline">
              Register here
            </a>
          </p>
        </motion.div>

        {/* Right: Floating Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex flex-1 items-center justify-center bg-blue-50"
        >
          <motion.img
            src={"/images/3-register.jpg"}
            alt="Doctor"
            className="rounded-xl shadow-lg w-[400px] h-[450px] object-cover"
            animate={{ y: [0, 0, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default DoctorLogin;
