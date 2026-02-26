import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const boardId = searchParams.get("boardId");

  const accessToken = (global as any).ACCESS_TOKEN;
  const cloudId = (global as any).cloudId;

  if (!accessToken || !cloudId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Jira Agile API endpoint for board issues
  const url = `https://api.atlassian.com/ex/jira/${cloudId}/rest/agile/1.0/board/${boardId}/issue`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch issues" }, { status: 500 });
  }
}