const nodemailer = require("nodemailer");

const getTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    family: 4, // forces IPv4 - fixes Render's SMTP timeout with Gmail
  });
};

const sendOTPEmail = async (toEmail, otp) => {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Intern Assistant" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "Your OTP for Intern Assistant Login",
    html: `<h2>Your OTP is: ${otp}</h2><p>This OTP is valid for 5 minutes.</p>`,
  });
};

const sendLoginSuccessEmail = async (toEmail) => {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Intern Assistant" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "Successful Login - Intern Assistant",
    html: "<h2>You have successfully logged in to Intern Assistant.</h2>",
  });
};

module.exports = { sendOTPEmail, sendLoginSuccessEmail };