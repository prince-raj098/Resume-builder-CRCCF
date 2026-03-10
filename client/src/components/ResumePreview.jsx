const ResumePreview = ({ data }) => {
  const sectionTitle = "mb-2 border-b pb-1 text-base font-bold text-slate-800";
  const card = "mb-3 rounded border border-slate-200 p-2";

  return (
    <div id="resume-preview" className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold">{data.personalInfo.name || "Your Name"}</h2>
      <p>{data.personalInfo.email}</p>
      <p>{data.personalInfo.phone}</p>
      <p>{data.personalInfo.address}</p>
      <p>DOB: {data.personalInfo.dob}</p>

      <div className="mt-6">
        <h3 className={sectionTitle}>Education</h3>
        {data.education.map((e, i) => (
          <div className={card} key={i}>
            <p className="font-semibold">
              {e.degree} {e.field ? `- ${e.field}` : ""}
            </p>
            <p>{e.institution}</p>
            <p>
              {e.startDate} - {e.endDate}
            </p>
            <p>{e.description}</p>
          </div>
        ))}

        <h3 className={sectionTitle}>Work Experience</h3>
        {data.workExperience.map((w, i) => (
          <div className={card} key={i}>
            <p className="font-semibold">
              {w.role} {w.company ? `@ ${w.company}` : ""}
            </p>
            <p>
              {w.startDate} - {w.endDate}
            </p>
            <p>{w.description}</p>
          </div>
        ))}

        <h3 className={sectionTitle}>Skills</h3>
        <p>{data.skills.join(", ")}</p>

        <h3 className={`${sectionTitle} mt-4`}>Projects</h3>
        {data.projects.map((p, i) => (
          <div className={card} key={i}>
            <p className="font-semibold">{p.title}</p>
            <p>{p.techStack}</p>
            <p>{p.link}</p>
            <p>{p.description}</p>
          </div>
        ))}

        <h3 className={sectionTitle}>Certifications</h3>
        <ul className="list-disc pl-6">
          {data.certifications.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ResumePreview;
