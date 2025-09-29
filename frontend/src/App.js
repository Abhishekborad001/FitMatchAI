// frontend/src/App.js
import React, { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import JobDescInput from "./components/JobDescInput";
import ReviewResult from "./components/ReviewResult";

function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!resumeFile || !jobDesc) {
      alert("Please upload a resume and enter job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", resumeFile);
    formData.append("job_desc", jobDesc);

    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/review", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">AI Resume Review</h1>

      <ResumeUpload setResumeFile={setResumeFile} />
      <JobDescInput jobDesc={jobDesc} setJobDesc={setJobDesc} />

      <button
        className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
        onClick={handleSubmit}
      >
        {loading ? "Reviewing..." : "Submit"}
      </button>

      {result && <ReviewResult result={result} />}
    </div>
  );
}

export default App;
