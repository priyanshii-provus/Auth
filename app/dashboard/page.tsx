"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBoards() {
      const res = await fetch("/api/boards");
      const data = await res.json();
      // data.values is now [] based on your screenshot
      setBoards(data.values || []);
      setLoading(false);
    }
    fetchBoards();
  }, []);

  if (loading) return <div className="p-10 text-center text-white">Connecting to Provus Jira...</div>;

  return (
    <main className="p-8 max-w-4xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6">Jira Planning Poker</h1>
      
      {boards.length === 0 ? (
        <div className="bg-yellow-900/30 border border-yellow-700 p-6 rounded-lg">
          <p className="text-yellow-200">
            <strong>No boards found!</strong> Your connection is successful, but we couldn't find any Agile boards in your account.
          </p>
          <a 
            href="https://provus.atlassian.net" 
            target="_blank" 
            className="mt-4 inline-block text-blue-400 underline"
          >
            Go to Jira and create a board →
          </a>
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