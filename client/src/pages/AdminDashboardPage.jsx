import { useEffect, useState } from "react";
import api from "../services/api";

const AdminDashboardPage = () => {
  const [resumes, setResumes] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [jsonText, setJsonText] = useState("");

  const fetchResumes = async () => {
    const response = await api.get("/resumes/admin");
    setResumes(response.data.data);
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const startEdit = (resume) => {
    setEditingId(resume._id);
    setJsonText(JSON.stringify(resume, null, 2));
  };

  const saveEdit = async () => {
    try {
      const parsed = JSON.parse(jsonText);
      await api.put(`/resumes/${editingId}`, parsed);
      setEditingId("");
      fetchResumes();
    } catch {
      alert("Invalid JSON. Please check your edits.");
    }
  };

  const deleteResume = async (id) => {
    if (!window.confirm("Delete this resume?")) return;
    await api.delete(`/resumes/${id}`);
    fetchResumes();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      <p className="text-sm text-slate-600">
        View, edit, and delete all resume submissions.
      </p>
      {editingId && (
        <div className="rounded border bg-white p-4 shadow">
          <h3 className="mb-2 font-semibold">Edit Resume JSON</h3>
          <textarea
            className="h-80 w-full rounded border p-2 font-mono text-xs"
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
          />
          <div className="mt-2 flex gap-2">
            <button onClick={saveEdit} className="rounded bg-blue-600 px-3 py-2 text-white">
              Save Changes
            </button>
            <button
              onClick={() => setEditingId("")}
              className="rounded bg-slate-600 px-3 py-2 text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3">
        {resumes.map((resume) => (
          <div key={resume._id} className="rounded border bg-white p-4 shadow-sm">
            <p className="font-semibold">{resume.personalInfo?.name}</p>
            <p className="text-sm">{resume.personalInfo?.email}</p>
            <p className="text-xs text-slate-500">
              Submitted: {new Date(resume.createdAt).toLocaleString()}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => startEdit(resume)}
                className="rounded bg-amber-600 px-3 py-1 text-sm text-white"
              >
                Edit
              </button>
              <button
                onClick={() => deleteResume(resume._id)}
                className="rounded bg-red-600 px-3 py-1 text-sm text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
