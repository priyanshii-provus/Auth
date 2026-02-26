import { NextResponse } from "next/server";

export async function GET() {
  const response = await fetch(
    "https://api.atlassian.com/oauth/token/accessible-resources",
    {
      headers: {
        Authorization: `Bearer ${global.ACCESS_TOKEN}`,
        Accept: "application/json",
      },
    }
  );

  const data = await response.json();

  global.cloudId = data[0].id;

  return NextResponse.json(data);
}