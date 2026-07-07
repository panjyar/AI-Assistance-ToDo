/**
 * Functionality: Utility function to generate JSON Web Tokens for authentication.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
