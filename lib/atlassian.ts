// lib/atlassian.ts

export async function getNewAccessToken() {
    const response = await fetch("https://auth.atlassian.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "refresh_token",
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        refresh_token: process.env.REFRESH_TOKEN,
      }),
    });
  
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Failed to refresh token:", errorData);
      throw new Error("Token refresh failed");
    }
  
    const data = await response.json();
    
    // Note: In production, you'd want to save the new access_token 
    // and the new refresh_token back to a database here.
    return data.access_token;
  }