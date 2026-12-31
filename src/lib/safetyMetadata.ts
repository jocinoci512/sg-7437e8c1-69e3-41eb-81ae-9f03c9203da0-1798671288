import { supabase } from "@/integrations/supabase/client";

const fallback = {
  "home": [
    "Cipher Trace | Fraud reporting and account safety",
    "Learn how to preserve payment records, protect account access and report suspected fraud directly to the appropriate authority."
  ],
  "about": [
    "About Cipher Trace | What a transaction record can show",
    "Learn what a blockchain record can establish, what stays uncertain and where to report suspected fraud."
  ],
  "contact": [
    "Contact and privacy | Cipher Trace",
    "Do not send account passwords, private keys, wallet recovery phrases or one-time verification codes through a contact form."
  ],
  "services": [
    "Blockchain tracing limitations | Cipher Trace",
    "Tracing may show where transactions moved. It cannot compel an exchange to freeze funds, issue seizure orders or guarantee a refund."
  ]
};
export type SafetyMeta = { title: string; description: string };
export async function readSafetyMeta(page: keyof typeof fallback): Promise<SafetyMeta> {
  const [title, description] = fallback[page];
  try {
    const { data, error } = await supabase.from("page_seo")
      .select("seo_title, seo_description").eq("page_slug", page).maybeSingle();
    if (!error && data?.seo_title?.trim() && data.seo_description?.trim()) {
      const combined = data.seo_title + " " + data.seo_description;
      // Avoid reintroducing the legacy placeholder and affiliation records.
      if (!/mastercard|world.class|placeholder|[<>]|\.\.\./i.test(combined)) {
        return { title: data.seo_title.trim(), description: data.seo_description.trim() };
      }
    }
  } catch {
    // Render the reviewed defaults if the public metadata lookup is unavailable.
  }
  return { title, description };
}
