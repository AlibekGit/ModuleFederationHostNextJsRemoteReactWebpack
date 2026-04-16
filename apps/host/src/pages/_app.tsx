import type { AppProps } from 'next/app';
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { revalidate } from "@module-federation/nextjs-mf/utils";

declare const __webpack_init_sharing__: (scope: string) => Promise<void>;

async function initMF() {
  if (typeof __webpack_init_sharing__ === 'function') {
    await __webpack_init_sharing__('default');
  }
  await revalidate();
}

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    initMF();
  }, []);
  const Header = ({children}: {children?: React.ReactNode}) => {
    const router = useRouter()
    return <>
      <h1>Host App</h1>

      <nav>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <button onClick={() => router.push('/remote2')}>
              remote2
            </button>
          </li>
          <li>
            <Link href="/test">Test</Link>
          </li>
        </ul>
      </nav>

      {children}
    </>
  }
  return <Header>
    <Component {...pageProps} />
  </Header>;
}
