import type { AppProps } from 'next/app'
import '../styles/globals.css'
import '../styles/dracula.css';
import Layout from '../components/Layout';

export default function App({ Component, pageProps }: AppProps) {
  return <main><Layout><Component {...pageProps} /></Layout></main>
}
