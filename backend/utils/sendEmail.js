const sendMail = async (toEmail, subject, html) => {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Intern Assistant", email: process.env.EMAIL_USER },
      to: [{ email: toEmail }],
      subject,
      htmlContent: html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Brevo error ${res.status}: ${body}`);
  }
};

const sendOTPEmail = async (toEmail, otp) => {
  await sendMail(
    toEmail,
    "Your OTP for Intern Assistant Login",
    `<h2>Your OTP is: ${otp}</h2><p>This OTP is valid for 5 minutes.</p>`
  );
};

const sendLoginSuccessEmail = async (toEmail) => {
  await sendMail(
    toEmail,
    "Successful Login - Intern Assistant",
    "<h2>You have successfully logged in to Intern Assistant.</h2>"
  );
};

module.exports = { sendOTPEmail, sendLoginSuccessEmail };