import dynamic from 'next/dynamic';

// Remote components are loaded dynamically to avoid SSR issues with federation
const RemoteButton = dynamic(
  () => import('remote1/Button').catch(() => () => <div>Remote unavailable</div>),
  { ssr: false }
);

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Host App (Next.js + Module Federation)</h1>
      <p>This is the host application. It consumes remote modules via MF.</p>
      <hr />
      <h2>Remote Button (from remote1):</h2>
      <RemoteButton />
    </main>
  );
}
