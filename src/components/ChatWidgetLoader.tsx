import { useEffect } from "react";

interface ChatWidgetLoaderProps {
  provider?: "livechat";
  idleDelayMs?: number;
}

type LiveChatWindow = Window & { __lc?: { license?: number } };

const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

export function ChatWidgetLoader({ provider = "livechat", idleDelayMs = 8000 }: ChatWidgetLoaderProps) {
  useEffect(() => {
    if (provider !== "livechat") {
      return;
    }
    const license = process.env.NEXT_PUBLIC_LIVECHAT_LICENSE_ID;
    if (!license) {
      return;
    }

    let loaded = false;
    let timer = 0;

    const cleanup = () => {
      window.clearTimeout(timer);
      INTERACTION_EVENTS.forEach((name) => window.removeEventListener(name, start));
    };

    const start = () => {
      if (loaded) {
        return;
      }
      loaded = true;
      cleanup();
      if (document.getElementById("livechat-script")) {
        return;
      }
      const w = window as LiveChatWindow;
      w.__lc = w.__lc || {};
      w.__lc.license = Number(license);
      const script = document.createElement("script");
      script.id = "livechat-script";
      script.async = true;
      script.src = "https://cdn.livechatinc.com/tracking.js";
      document.body.appendChild(script);
    };

    timer = window.setTimeout(start, idleDelayMs);
    INTERACTION_EVENTS.forEach((name) => window.addEventListener(name, start, { passive: true }));

    return cleanup;
  }, [provider, idleDelayMs]);

  return null;
}