export default function Home() {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Welcome to AgentFlow AI
      </h1>
      <p style={{ fontSize: '1.125rem', maxWidth: '640px' }}>
        Enterprise SaaS Platform for creating, managing, deploying, and monetizing AI
        agents. Next.js 14 App Router and TypeScript setup verified successfully.
      </p>
    </main>
  );
}
