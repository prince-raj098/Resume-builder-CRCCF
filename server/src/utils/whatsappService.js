const twilio = require("twilio");

const sendResumeWhatsApp = async ({ phone, password, resumeId }) => {
  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );

  const mediaUrl = `${process.env.PUBLIC_BASE_URL}/api/resumes/${resumeId}/pdf-file`;
  const body = `Your resume PDF is ready.\nPassword: ${password}`;

  return client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: `whatsapp:${phone}`,
    body,
    mediaUrl: [mediaUrl],
  });
};

module.exports = { sendResumeWhatsApp };
