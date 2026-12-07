import { Html, Head, Main, NextScript } from 'next/document'

// Apply the saved or system theme before first paint, so dark-mode visitors don't see a light flash.
const themeScript = `try{var s=localStorage.getItem('darkMode');if(s==='true'||(s===null&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

export default function Document() {
  return (
    <Html lang="en-CA">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
