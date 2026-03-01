import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const accessToken = process.env.ACCESS_TOKEN;
    const cloudId = process.env.CLOUD_ID;

    if (!accessToken || !cloudId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();

        // Jira API endpoint to create an issue
        // Requires write:jira-work scope
        const url = `https://api.atlassian.com/ex/jira/${cloudId}/rest/api/3/issue`;

        const response = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            // Example body:
            // {
            //   "fields": {
            //      "project": {
            //         "key": "DEV"
            //      },
            //      "summary": "Main order flow broken",
            //      "description": {
            //         "type": "doc",
            //         "version": 1,
            //         "content": [
            //            {
            //               "type": "paragraph",
            //               "content": [
            //                  {
            //                     "text": "Order entry fails when selecting supplier.",
            //                     "type": "text"
            //                  }
            //               ]
            //            }
            //         ]
            //      },
            //      "issuetype": {
            //         "name": "Bug"
            //      }
            //   }
            // }
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ error: data }, { status: response.status });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create issue" }, { status: 500 });
    }
}
