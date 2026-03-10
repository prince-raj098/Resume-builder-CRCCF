const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema(
  {
    personalInfo: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      dob: { type: String, required: true },
      address: { type: String, required: true },
      whatsappNumber: { type: String, default: "" },
    },
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        startDate: String,
        endDate: String,
        description: String,
      },
    ],
    workExperience: [
      {
        company: String,
        role: String,
        startDate: String,
        endDate: String,
        description: String,
      },
    ],
    skills: [String],
    projects: [
      {
        title: String,
        techStack: String,
        link: String,
        description: String,
      },
    ],
    certifications: [String],
    resumePassword: { type: String, required: true },
    whatsappSent: { type: Boolean, default: false },
    latestPdfBase64: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", ResumeSchema);
