import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="XIK4-m4pFLr_Vs5QkOXff7agGxIjSSHPOqymgLaNFGI" />
        
        {/* PERFORMANCE: Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://analytics.ahrefs.com" />
        <link rel="dns-prefetch" href="https://player.vimeo.com" />
        
        {/* PERFORMANCE: Preload critical fonts with font-display:swap */}
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />

        {/* Ahrefs Analytics */}
        <script 
          src="https://analytics.ahrefs.com/analytics.js" 
          data-key="ENpH7DTlHJ9NJ4qAA0w+nw" 
          async
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* SEO & Security - Enhanced for better Google indexing */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
        <meta name="author" content="Cipher Trace - Mastercard" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Open Graph defaults */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Cipher Trace" />
        
        {/* Twitter Card defaults */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTrace" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}