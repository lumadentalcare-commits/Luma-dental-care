const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        // IMPORTANT: this must be a 16-character Gmail App Password,
        // not your regular Gmail account password. Regular passwords
        // will fail with "Invalid login" / "Username and Password not accepted".
        // Generate one at: https://myaccount.google.com/apppasswords
        // (requires 2-Step Verification to be enabled on the account)
        pass: process.env.EMAIL_PASS
    }
});

// Check Gmail connection when backend starts
transporter.verify((error, success) => {
    if (error) {
        console.error("❌ Gmail connection failed:", error.message);
    } else {
        console.log("✅ Gmail SMTP connection successful");
    }
});

module.exports = transporter;