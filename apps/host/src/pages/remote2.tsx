import dynamic from 'next/dynamic';
import Link from 'next/link';

const RemoteWidget = dynamic(
  () => import('remote2/Widget').catch(() => () => (
    <div style={{ color: 'red', padding: '1rem', border: '1px solid red', borderRadius: '6px' }}>
      remote2 недоступен — запустите: <code>nx serve remote2</code>
    </div>
  )),
  { ssr: false,
    loading: () => <div>Загрузка...</div>,
  }
);

export default function Remote2Page() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <Link href="/" style={{ color: '#0070f3' }}>← Home</Link>
      <h1 style={{ margin: '1rem 0' }}>Remote2 Page</h1>
      <p style={{ marginBottom: '1.5rem', color: '#555' }}>
        Эта страница загружает компонент из <strong>remote2</strong> (webpack + React) через Module Federation.
      </p>
      <RemoteWidget title="Widget из remote2" />
    </main>
  );
}
