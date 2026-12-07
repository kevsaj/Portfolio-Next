import type { AppProps } from 'next/app';
import { Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Backdrop from '../components/Backdrop';
import '../styles/globals.scss'

// One family for the whole site: the wide cut for headings, the normal cut for body text.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-archivo: ${archivo.style.fontFamily};
        }
      `}</style>
      <Backdrop />
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}

export default MyApp
