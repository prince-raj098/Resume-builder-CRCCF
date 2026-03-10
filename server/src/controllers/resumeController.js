const Resume = require("../models/Resume");
const asyncHandler = require("../middleware/asyncHandler");
const {
  deploymentStartTime,
  submissionWindowMs,
  isSubmissionOpen,
  getRemainingMs,
} = require("../config/deploymentClock");
const { generateResumePdfBuffer } = require("../utils/pdfGenerator");
const { sendResumeEmail } = require("../utils/emailService");
const { sendResumeWhatsApp } = require("../utils/whatsappService");

const buildPassword = (name, dob) =>
  `${(name || "User").split(" ")[0]}-${dob || "0000-00-00"}`;

const getSubmissionStatus = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      deploymentStartTime,
      expiresAt: new Date(deploymentStartTime.getTime() + submissionWindowMs),
      submissionOpen: isSubmissionOpen(),
      remainingSeconds: Math.floor(getRemainingMs() / 1000),
      message: isSubmissionOpen()
        ? "Submission is currently open."
        : "Resume submission time has expired.",
    },
  });
});

const createResume = asyncHandler(async (req, res) => {
  const data = req.body;
  const password = buildPassword(data.personalInfo?.name, data.personalInfo?.dob);
  const resume = await Resume.create({
    ...data,
    resumePassword: password,
  });

  res.status(201).json({
    success: true,
    message: "Resume saved successfully",
    data: resume,
  });
});

const getAllResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find().sort({ createdAt: -1 });
  res.json({ success: true, data: resumes });
});

const getResumeById = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }
  res.json({ success: true, data: resume });
});

const updateResume = asyncHandler(async (req, res) => {
  const payload = req.body;
  if (payload.personalInfo?.name || payload.personalInfo?.dob) {
    payload.resumePassword = buildPassword(
      payload.personalInfo?.name,
      payload.personalInfo?.dob
    );
  }

  const resume = await Resume.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }

  res.json({ success: true, message: "Resume updated", data: resume });
});

const deleteResume = asyncHandler(async (req, res) => {
  const deleted = await Resume.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }
  res.json({ success: true, message: "Resume deleted successfully" });
});

const generatePdf = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }

  const pdfBuffer = await generateResumePdfBuffer(
    resume.toObject(),
    resume.resumePassword
  );
  resume.latestPdfBase64 = pdfBuffer.toString("base64");
  await resume.save();

  res.json({
    success: true,
    message: "PDF generated successfully",
    data: {
      password: resume.resumePassword,
      pdfBase64: resume.latestPdfBase64,
    },
  });
});

const streamPdfFile = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }

  let pdfBase64 = resume.latestPdfBase64;
  if (!pdfBase64) {
    const pdfBuffer = await generateResumePdfBuffer(
      resume.toObject(),
      resume.resumePassword
    );
    pdfBase64 = pdfBuffer.toString("base64");
    resume.latestPdfBase64 = pdfBase64;
    await resume.save();
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "inline; filename=resume.pdf");
  res.send(Buffer.from(pdfBase64, "base64"));
});

const emailResume = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const resume = await Resume.findById(req.params.id);
  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }

  const pdfBuffer = await generateResumePdfBuffer(
    resume.toObject(),
    resume.resumePassword
  );
  await sendResumeEmail({
    to: email || resume.personalInfo.email,
    password: resume.resumePassword,
    pdfBuffer,
  });

  res.json({ success: true, message: "Resume sent to email successfully" });
});

const sendWhatsApp = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) {
    return res.status(404).json({ success: false, message: "Resume not found" });
  }

  if (resume.whatsappSent) {
    return res.status(409).json({
      success: false,
      message: "WhatsApp resume already sent. Resend is disabled.",
    });
  }

  if (!resume.personalInfo.whatsappNumber) {
    return res.status(400).json({
      success: false,
      message: "WhatsApp number is not available in this resume.",
    });
  }

  const pdfBuffer = await generateResumePdfBuffer(
    resume.toObject(),
    resume.resumePassword
  );
  resume.latestPdfBase64 = pdfBuffer.toString("base64");
  await resume.save();

  await sendResumeWhatsApp({
    phone: resume.personalInfo.whatsappNumber,
    password: resume.resumePassword,
    resumeId: resume._id.toString(),
  });

  resume.whatsappSent = true;
  await resume.save();

  res.json({
    success: true,
    message: "Resume sent over WhatsApp",
    data: { whatsappSent: true },
  });
});

module.exports = {
  getSubmissionStatus,
  createResume,
  getAllResumes,
  getResumeById,
  updateResume,
  deleteResume,
  generatePdf,
  streamPdfFile,
  emailResume,
  sendWhatsApp,
};
