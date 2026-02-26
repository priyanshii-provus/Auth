"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BoardPage() {
  const params = useParams();
  const boardId = params.id;
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIssues() {
      const res = await fetch(`/api/issues?boardId=${boardId}`);
      const data = await res.json();
      setIssues(data.issues || []);
      setLoading(false);
    }
    if (boardId) fetchIssues();
  }, [boardId]);

  if (loading) return <div className="p-10 text-center">Loading issues...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Issues for Board #{boardId}</h1>
      <div className="space-y-4">
        {issues.map((issue: any) => (
          <div key={issue.id} className="p-4 border rounded shadow-sm flex justify-between items-center bg-white">
            <div>
              <span className="text-sm font-bold text-gray-400">{issue.key}</span>
              <p className="text-lg">{issue.fields.summary}</p>
            </div>
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Estimate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
