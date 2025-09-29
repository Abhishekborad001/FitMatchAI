import React from "react";

function ReviewResult({ result }) {
  return (
    <div className="mt-6 p-4 border rounded bg-gray-50">
      <h2 className="text-xl font-bold mb-2">Resume Review</h2>
      <p>
        <strong>Match Score:</strong> {result.similarity_score}
      </p>
      <p className="mt-2 whitespace-pre-line">{result.review}</p>
    </div>
  );
}

export default ReviewResult;
