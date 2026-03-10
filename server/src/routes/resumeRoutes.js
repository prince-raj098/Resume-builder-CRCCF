const express = require("express");
const submissionTimeGate = require("../middleware/timeGate");
const {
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
} = require("../controllers/resumeController");

const router = express.Router();

router.get("/meta/submission-status", getSubmissionStatus);
router.post("/resumes", submissionTimeGate, createResume);
router.get("/resumes/admin", getAllResumes);
router.get("/resumes/:id", getResumeById);
router.put("/resumes/:id", updateResume);
router.delete("/resumes/:id", deleteResume);
router.post("/resumes/:id/pdf", generatePdf);
router.get("/resumes/:id/pdf-file", streamPdfFile);
router.post("/resumes/:id/email", emailResume);
router.post("/resumes/:id/whatsapp", sendWhatsApp);

module.exports = router;
