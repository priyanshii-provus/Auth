import { NextResponse } from "next/server";

export async function GET() {
  // Use the dynamic token from the login flow
  const accessToken = (global as any).ACCESS_TOKEN;
  const cloudId = (global as any).cloudId;

  if (!accessToken || !cloudId) {
    return NextResponse.json({ error: "Please login at /api/login" }, { status: 401 });
  }

  const url = `https://api.atlassian.com/ex/jira/${cloudId}/rest/agile/1.0/board`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
  });

  const data = await response.json();
  return NextResponse.json(data);
}