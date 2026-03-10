const nodemailer = require("nodemailer");

const sendResumeEmail = async ({ to, password, pdfBuffer }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject: "Your Resume (Password Protected)",
    html: `<p>Please find your resume attached.</p><p><strong>Password:</strong> ${password}</p>`,
    attachments: [
      {
        filename: "resume.pdf",
        content: pdfBuffer,
      },
    ],
  });
};

module.exports = { sendResumeEmail };
