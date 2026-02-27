import { NextResponse } from "next/server";

export async function GET() {
  //const url = `https://api.atlassian.com/ex/jira/${global.cloudId}/rest/agile/1.0/board`;
  const url = `https://api.atlassian.com/ex/jira/${process.env.CLOUD_ID}/rest/ag...`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
      Accept: "application/json",
    },
  });

  const data = await response.json();
  return NextResponse.json(data);
}