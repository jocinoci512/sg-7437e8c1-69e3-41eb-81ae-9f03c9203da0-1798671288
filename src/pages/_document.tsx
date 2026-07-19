import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="XIK4-m4pFLr_Vs5QkOXff7agGxIjSSHPOqymgLaNFGI" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* SEO Meta Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Cipher Trace" />
        <meta name="copyright" content="Cipher Trace - A Mastercard Company" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Cipher Trace" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}