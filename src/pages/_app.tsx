import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ChatWidgetLoader } from "@/components/ChatWidgetLoader";

const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${plexSans.style.fontFamily};
          --font-mono: ${plexMono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
      <ChatWidgetLoader />
    </>
  );
}