import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="XIK4-m4pFLr_Vs5QkOXff7agGxIjSSHPOqymgLaNFGI" />
        
        {/* PERFORMANCE: Preconnect to external domains */}
        <link rel="preconnect" href="https://analytics.ahrefs.com" />
        <link rel="dns-prefetch" href="https://player.vimeo.com" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* SEO & Security - Enhanced for better Google indexing */}
        <meta name="author" content="Cipher Trace, a Mastercard Company" />
        <meta name="language" content="English" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="ENpH7DTlHJ9NJ4qAA0w+nw"
          strategy="lazyOnload"
        />
      </body>
    </Html>
  );
}