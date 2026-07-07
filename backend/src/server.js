/**
 * Functionality: Entry point for the backend server, starts listening on the configured port.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

// Guard against unhandled promise rejections crashing silently
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
});
