import React from "react";

function ResumeUpload({ setResumeFile }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">Upload Resume (PDF):</label>
      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setResumeFile(e.target.files[0])}
        className="border p-2 w-full"
      />
    </div>
  );
}

export default ResumeUpload;
