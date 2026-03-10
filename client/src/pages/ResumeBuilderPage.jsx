import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import DynamicSection from "../components/DynamicSection";
import ResumePreview from "../components/ResumePreview";

const defaultResume = {
  personalInfo: {
    name: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    whatsappNumber: "",
  },
  education: [
    {
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ],
  workExperience: [
    { company: "", role: "", startDate: "", endDate: "", description: "" },
  ],
  skills: [],
  projects: [{ title: "", techStack: "", link: "", description: "" }],
  certifications: [],
};

const ResumeBuilderPage = () => {
  const [formData, setFormData] = useState(defaultResume);
  const [status, setStatus] = useState({ submissionOpen: true, message: "" });
  const [savedResumeId, setSavedResumeId] = useState("");
  const [password, setPassword] = useState("");
  const [emailTarget, setEmailTarget] = useState("");
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const response = await api.get("/meta/submission-status");
      setStatus(response.data.data);
    })();
  }, []);

  const canSubmit = status.submissionOpen;

  const handlePersonalChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const updateDynamicEntry = (section, index, field, value) => {
    setFormData((prev) => {
      const copied = [...prev[section]];
      copied[index] = { ...copied[index], [field]: value };
      return { ...prev, [section]: copied };
    });
  };

  const addDynamicEntry = (section, template) => {
    setFormData((prev) => ({ ...prev, [section]: [...prev[section], template] }));
  };

  const removeDynamicEntry = (section, index) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    try {
      const response = await api.post("/resumes", formData);
      setSavedResumeId(response.data.data._id);
      setPassword(response.data.data.resumePassword);
      setEmailTarget(formData.personalInfo.email);
      setWhatsappSent(Boolean(response.data.data.whatsappSent));
      alert("Resume saved successfully.");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to submit resume.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!savedResumeId) return alert("Please submit resume first.");
    const response = await api.post(`/resumes/${savedResumeId}/pdf`);
    const { pdfBase64, password: generatedPassword } = response.data.data;
    setPassword(generatedPassword);

    const bytes = Uint8Array.from(atob(pdfBase64), (c) => c.charCodeAt(0));
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume.pdf";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = async () => {
    if (!savedResumeId) return alert("Please submit resume first.");
    await api.post(`/resumes/${savedResumeId}/email`, { email: emailTarget });
    alert("Resume emailed successfully.");
  };

  const handleWhatsApp = async () => {
    if (!savedResumeId) return alert("Please submit resume first.");
    const response = await api.post(`/resumes/${savedResumeId}/whatsapp`);
    setWhatsappSent(response.data.data?.whatsappSent || true);
    alert("Resume sent on WhatsApp.");
  };

  const skillsInput = useMemo(() => formData.skills.join(", "), [formData.skills]);
  const certInput = useMemo(
    () => formData.certifications.join(", "),
    [formData.certifications]
  );

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 print:block">
      <form onSubmit={handleSubmit} className="space-y-4 print:hidden">
        {!canSubmit && (
          <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
            Resume submission time has expired.
          </div>
        )}

        <section className="rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Personal Information</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              ["name", "Name"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["dob", "DOB (YYYY-MM-DD)"],
              ["address", "Address"],
              ["whatsappNumber", "WhatsApp Number (+91xxxxxxxxxx)"],
            ].map(([field, label]) => (
              <input
                key={field}
                className="w-full rounded border p-2"
                placeholder={label}
                value={formData.personalInfo[field]}
                onChange={(e) => handlePersonalChange(field, e.target.value)}
              />
            ))}
          </div>
        </section>

        <DynamicSection
          title="Education"
          entries={formData.education}
          emptyTemplate={{
            institution: "",
            degree: "",
            field: "",
            startDate: "",
            endDate: "",
            description: "",
          }}
          fields={[
            { name: "institution", label: "Institution" },
            { name: "degree", label: "Degree" },
            { name: "field", label: "Field" },
            { name: "startDate", label: "Start Date" },
            { name: "endDate", label: "End Date" },
            { name: "description", label: "Description" },
          ]}
          onAdd={(template) => addDynamicEntry("education", template)}
          onRemove={(idx) => removeDynamicEntry("education", idx)}
          onChange={(idx, field, value) =>
            updateDynamicEntry("education", idx, field, value)
          }
        />

        <DynamicSection
          title="Work Experience"
          entries={formData.workExperience}
          emptyTemplate={{
            company: "",
            role: "",
            startDate: "",
            endDate: "",
            description: "",
          }}
          fields={[
            { name: "company", label: "Company" },
            { name: "role", label: "Role" },
            { name: "startDate", label: "Start Date" },
            { name: "endDate", label: "End Date" },
            { name: "description", label: "Description" },
          ]}
          onAdd={(template) => addDynamicEntry("workExperience", template)}
          onRemove={(idx) => removeDynamicEntry("workExperience", idx)}
          onChange={(idx, field, value) =>
            updateDynamicEntry("workExperience", idx, field, value)
          }
        />

        <DynamicSection
          title="Projects"
          entries={formData.projects}
          emptyTemplate={{ title: "", techStack: "", link: "", description: "" }}
          fields={[
            { name: "title", label: "Project Title" },
            { name: "techStack", label: "Tech Stack" },
            { name: "link", label: "Project Link" },
            { name: "description", label: "Description" },
          ]}
          onAdd={(template) => addDynamicEntry("projects", template)}
          onRemove={(idx) => removeDynamicEntry("projects", idx)}
          onChange={(idx, field, value) =>
            updateDynamicEntry("projects", idx, field, value)
          }
        />

        <section className="rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Skills & Certifications</h2>
          <textarea
            className="mb-3 w-full rounded border p-2"
            placeholder="Skills (comma separated)"
            value={skillsInput}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                skills: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              }))
            }
          />
          <textarea
            className="w-full rounded border p-2"
            placeholder="Certifications (comma separated)"
            value={certInput}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                certifications: e.target.value
                  .split(",")
                  .map((c) => c.trim())
                  .filter(Boolean),
              }))
            }
          />
        </section>

        <button
          type="submit"
          disabled={!canSubmit || loading}
          className="w-full rounded bg-green-600 p-3 font-semibold text-white disabled:bg-slate-400"
        >
          {loading ? "Submitting..." : "Submit Resume"}
        </button>

        <div className="space-y-2 rounded-lg border bg-white p-4 shadow-sm">
          <h3 className="font-semibold">Resume Actions</h3>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            <button
              type="button"
              onClick={handleDownload}
              className="rounded bg-blue-600 p-2 text-white"
            >
              Download Resume
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="rounded bg-slate-700 p-2 text-white"
            >
              Print Resume
            </button>
            <button
              type="button"
              onClick={handleEmail}
              className="rounded bg-amber-600 p-2 text-white"
            >
              Email Resume
            </button>
          </div>
          <input
            className="w-full rounded border p-2"
            placeholder="Email address for sending resume"
            value={emailTarget}
            onChange={(e) => setEmailTarget(e.target.value)}
          />
          <button
            type="button"
            onClick={handleWhatsApp}
            disabled={whatsappSent}
            className="w-full rounded bg-emerald-600 p-2 text-white disabled:bg-slate-400"
          >
            {whatsappSent ? "WhatsApp Sent (Resend Disabled)" : "Send on WhatsApp"}
          </button>
          {password && (
            <p className="rounded bg-yellow-50 p-2 text-sm text-yellow-900">
              PDF Password: <strong>{password}</strong>
            </p>
          )}
        </div>
      </form>

      <div className="lg:sticky lg:top-4">
        <ResumePreview data={formData} />
      </div>
    </div>
  );
};

export default ResumeBuilderPage;
