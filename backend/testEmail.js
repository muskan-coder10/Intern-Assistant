require("dotenv").config();
console.log("EMAIL_USER set:", !!process.env.EMAIL_USER);
console.log("BREVO_API_KEY set:", !!process.env.BREVO_API_KEY);

const { sendOTPEmail } = require("./utils/sendEmail");

sendOTPEmail("tomboy789523@gmail.com", "123456")
  .then(() => console.log("Brevo ne mail accept kar li"))
  .catch((err) => console.error("Error:", err.message));