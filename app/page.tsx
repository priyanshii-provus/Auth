export default function Home() {
  return (
    <div>
      <h1>Jira OAuth App</h1>
      <a href="/api/login">
        <button>Login with Jira</button>
      </a>
      <br /><br />
      <a href="/api/boards">
        <button>Get Boards</button>
      </a>
    </div>
  );
}