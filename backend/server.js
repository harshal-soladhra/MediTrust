//start a server

require("dotenv").config();
const app = require("./src/app");
const connectionDB = require("./src/db/db");

connectionDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
