import React from "react";

function JobDescInput({ jobDesc, setJobDesc }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">Job Description:</label>
      <textarea
        className="border p-2 w-full h-32"
        placeholder="Paste job description here..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />
    </div>
  );
}

export default JobDescInput;
