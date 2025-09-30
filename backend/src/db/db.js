const mongoose = require("mongoose");
require("dotenv").config();

function connectionDB() {
    mongoose.connect(process.env.MONGO_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => {
        console.log("✅ MongoDB Atlas connected");
    })
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err);
    });
}

module.exports = connectionDB;
