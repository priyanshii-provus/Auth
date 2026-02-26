export default function Home() {
  const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;

  const authUrl = `https://auth.atlassian.com/authorize?audience=api.atlassian.com&client_id=${clientId}&scope=read:jira-work%20write:jira-work%20read:jira-user&redirect_uri=http://localhost:3000/api/callback&state=provus123&response_type=code&prompt=consent`;

  return (
    <div style={{ padding: 40 }}>
      <h1>Jira OAuth Login</h1>
      <a href={authUrl}>
        <button>Login with Jira</button>
      </a>
    </div>
  );
}