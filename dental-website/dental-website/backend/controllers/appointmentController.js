const pool = require("../config/db");
const transporter = require("../config/mailer");

console.log("POOL TYPE:", typeof pool);
console.log("POOL QUERY:", typeof pool.query);

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createAppointment = async (req, res) => {
  try {
    const {
      full_name,
      phone,
      email,
      preferred_date,
      service,
      message
    } = req.body;

    console.log("[APPOINTMENT] Request received");

    // Validation
    const missing = [];

    if (!full_name || !full_name.trim()) {
      missing.push("full_name");
    }

    if (!phone || !phone.trim()) {
      missing.push("phone");
    }

    if (!email || !email.trim()) {
      missing.push("email");
    }

    if (!preferred_date) {
      missing.push("preferred_date");
    }

    if (!service || !service.trim()) {
      missing.push("service");
    }

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required field(s): ${missing.join(", ")}`
      });
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address"
      });
    }

    // Save appointment
    console.log("[DATABASE] Saving appointment...");

    const [result] = await pool.query(
      `INSERT INTO appointments
      (full_name, phone, email, preferred_date, service, message)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        full_name.trim(),
        phone.trim(),
        email.trim(),
        preferred_date,
        service.trim(),
        message ? message.trim() : null
      ]
    );

    console.log(
      "[DATABASE] Appointment saved. ID:",
      result.insertId
    );

    // Send email
    console.log("[EMAIL] Starting email notification...");

    const mailInfo = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "lumadentalcare@gmail.com",
      subject: "New Appointment Request - Luma Dental Care",

      html: `
        <h2>New Appointment Request</h2>

        <p>
          <strong>Appointment ID:</strong>
          ${result.insertId}
        </p>

        <p>
          <strong>Patient Name:</strong>
          ${escapeHtml(full_name)}
        </p>

        <p>
          <strong>Phone:</strong>
          ${escapeHtml(phone)}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(email)}
        </p>

        <p>
          <strong>Preferred Date:</strong>
          ${escapeHtml(preferred_date)}
        </p>

        <p>
          <strong>Service:</strong>
          ${escapeHtml(service)}
        </p>

        <p>
          <strong>Message:</strong>
          ${escapeHtml(message || "No message provided")}
        </p>
      `
    });

    console.log("[EMAIL] Email sent successfully!");
    console.log("[EMAIL] Message ID:", mailInfo.messageId);

    return res.status(201).json({
      success: true,
      message: "Appointment request submitted successfully",
      appointmentId: result.insertId
    });

  } catch (error) {
    console.error("[APPOINTMENT ERROR]", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit appointment request",
      error: error.message
    });
  }
};

module.exports = { createAppointment };