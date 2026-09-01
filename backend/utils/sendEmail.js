const nodemailer = require("nodemailer");
const dns = require("dns");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  pool: true,
  maxConnections: 3,
  maxMessages: 100,
  connectionTimeout: 10000,
  lookup: (hostname, options, callback) => {
    dns.lookup(hostname, { family: 4 }, callback); // force IPv4 resolution
  },
});

const sendOTPEmail = async (toEmail, otp) => {
  await transporter.sendMail({
    from: `"Intern Assistant" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "Your OTP for Intern Assistant Login",
    html: `<h2>Your OTP is: ${otp}</h2><p>This OTP is valid for 5 minutes.</p>`,
  });
};

const sendLoginSuccessEmail = async (toEmail) => {
  await transporter.sendMail({
    from: `"Intern Assistant" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "Successful Login - Intern Assistant",
    html: "<h2>You have successfully logged in to Intern Assistant.</h2>",
  });
};

module.exports = { sendOTPEmail, sendLoginSuccessEmail };