"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [workspaceName, setWorkspaceName] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBoards() {
      try {
        const res = await fetch("/api/boards");
        if (res.status === 401) {
          window.location.href = "/api/login";
          return;
        }

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to fetch boards");
          setLoading(false);
          return;
        }

        setBoards(data.values || []);
        setWorkspaceName(data.workspaceName);
      } catch (err: any) {
        setError(err.message || "An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchBoards();
  }, []);

  if (loading) return <div className="p-10 text-center text-white">Connecting to {workspaceName || 'Provus'} Jira...</div>;

  return (
    <main className="p-8 max-w-4xl mx-auto text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-400">Jira Planning Poker</h1>
        {workspaceName && (
          <span className="bg-blue-900/40 text-blue-200 px-3 py-1 rounded-full text-sm border border-blue-700">
            Connected to: {workspaceName}
          </span>
        )}
      </div>

      {error ? (
        <div className="bg-red-900/30 border border-red-700 p-6 rounded-lg">
          <p className="text-red-200">
            <strong>Error gathering boards:</strong> {error}
          </p>
          <a
            href="/api/login"
            className="mt-4 inline-block bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Reconnect to Jira
          </a>
        </div>
      ) : boards.length === 0 ? (
        <div className="bg-yellow-900/30 border border-yellow-700 p-6 rounded-lg">
          <p className="text-yellow-200">
            <strong>No boards found in {workspaceName}!</strong> Your connection is successful, but we couldn't find any Agile boards in this specific workspace.
          </p>
          <p className="text-gray-400 mt-2 text-sm italic">
            Hint: If you have multiple Jira sites, make sure you selected the right one during authorization.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="/api/login"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Try Reconnecting (Select Site)
            </a>
            <a
              href="https://provusinc.atlassian.net"
              target="_blank"
              className="text-blue-400 underline self-center"
            >
              Open Jira in new tab →
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {boards.map((board: any) => (
            <div key={board.id} className="border border-gray-700 p-6 rounded-lg bg-gray-900">
              <h2 className="text-xl font-semibold text-blue-400">{board.name}</h2>
              <p className="text-gray-400 text-sm mt-1 uppercase">{board.type} Board</p>
              <button
                onClick={() => window.location.href = `/board/${board.id}`}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
              >
                Select Board
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}