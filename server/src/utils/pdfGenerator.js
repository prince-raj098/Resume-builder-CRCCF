const PDFDocument = require("pdfkit");

// Generates multi-page, password-protected PDF from resume JSON data.
const generateResumePdfBuffer = (resume, password) =>
  new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
      userPassword: password,
      ownerPassword: `${password}-owner`,
      permissions: {
        printing: "highResolution",
        modifying: false,
        copying: false,
        annotating: false,
      },
    });

    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const sectionHeader = (title) => {
      doc.moveDown(0.8);
      doc.fontSize(14).fillColor("#1E3A8A").text(title);
      doc.moveDown(0.3);
      doc.fillColor("black").fontSize(11);
    };

    doc.fontSize(22).fillColor("#0F172A").text(resume.personalInfo?.name || "Resume");
    doc.moveDown(0.2);
    doc.fontSize(11).fillColor("black");
    doc.text(`Email: ${resume.personalInfo?.email || ""}`);
    doc.text(`Phone: ${resume.personalInfo?.phone || ""}`);
    doc.text(`Date of Birth: ${resume.personalInfo?.dob || ""}`);
    doc.text(`Address: ${resume.personalInfo?.address || ""}`);

    sectionHeader("Education");
    (resume.education || []).forEach((item, index) => {
      doc
        .font("Helvetica-Bold")
        .text(`${index + 1}. ${item.degree || ""} ${item.field ? `(${item.field})` : ""}`);
      doc.font("Helvetica");
      doc.text(`Institution: ${item.institution || ""}`);
      doc.text(`Duration: ${item.startDate || ""} - ${item.endDate || ""}`);
      doc.text(`Details: ${item.description || ""}`);
      doc.moveDown(0.5);
    });

    sectionHeader("Work Experience");
    (resume.workExperience || []).forEach((item, index) => {
      doc.font("Helvetica-Bold").text(`${index + 1}. ${item.role || ""} @ ${item.company || ""}`);
      doc.font("Helvetica");
      doc.text(`Duration: ${item.startDate || ""} - ${item.endDate || ""}`);
      doc.text(`Details: ${item.description || ""}`);
      doc.moveDown(0.5);
    });

    sectionHeader("Skills");
    doc.text((resume.skills || []).join(", "));

    sectionHeader("Projects");
    (resume.projects || []).forEach((item, index) => {
      doc.font("Helvetica-Bold").text(`${index + 1}. ${item.title || "Project"}`);
      doc.font("Helvetica");
      doc.text(`Tech Stack: ${item.techStack || ""}`);
      doc.text(`Link: ${item.link || ""}`);
      doc.text(`Details: ${item.description || ""}`);
      doc.moveDown(0.5);
    });

    sectionHeader("Certifications");
    (resume.certifications || []).forEach((cert, index) => {
      doc.text(`${index + 1}. ${cert}`);
    });

    doc.end();
  });

module.exports = { generateResumePdfBuffer };
