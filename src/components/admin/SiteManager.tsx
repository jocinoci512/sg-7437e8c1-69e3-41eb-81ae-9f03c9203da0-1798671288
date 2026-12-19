import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RecordManager, type FieldConfig } from "@/components/admin/RecordManager";
import { RatingsOverview } from "@/components/admin/RatingsOverview";
import { ErrorLogSection } from "@/components/admin/ErrorLogSection";

interface SiteManagerProps {
  canEdit: boolean;
}

const alertFields: FieldConfig[] = [
  { name: "title", label: "Headline", type: "text", required: true, placeholder: "Fake exchange apps on social media ads" },
  { name: "summary", label: "Summary", type: "textarea", required: true, help: "Two or three sentences: what is happening and what people should do." },
  { name: "severity", label: "Severity", type: "select", options: ["advisory", "high", "critical"] },
  { name: "category", label: "Category", type: "text", placeholder: "Investment fraud" },
  { name: "source_name", label: "Source name", type: "text", placeholder: "FTC" },
  { name: "source_url", label: "Source link", type: "url", placeholder: "https://", help: "Link to the official warning or news report. Must start with https://" },
  { name: "published_at", label: "Publish date", type: "datetime", help: "Leave empty to use the current time." },
];

const videoFields: FieldConfig[] = [
  { name: "vimeo_id", label: "Vimeo video ID", type: "text", required: true, placeholder: "996807223", help: "The number at the end of the Vimeo link, e.g. vimeo.com/996807223" },
  { name: "title", label: "Title", type: "text", required: true },
  { name: "scam_type", label: "Scam type", type: "text", placeholder: "Romance scam" },
  { name: "country", label: "Country", type: "text", placeholder: "United States" },
  { name: "country_code", label: "Country code", type: "text", placeholder: "US", help: "Two capital letters (ISO code). Shows the flag." },
  { name: "description", label: "Description", type: "textarea" },
  { name: "sort_order", label: "Display order", type: "number", placeholder: "1" },
];

const countryFields: FieldConfig[] = [
  { name: "country", label: "Country", type: "text", required: true, placeholder: "Canada" },
  { name: "country_code", label: "Country code", type: "text", required: true, placeholder: "CA", help: "Two capital letters (ISO code)." },
  { name: "focus", label: "Case focus", type: "text", placeholder: "Investment fraud" },
  { name: "sort_order", label: "Display order", type: "number", placeholder: "1" },
];

const sourceFields: FieldConfig[] = [
  { name: "outlet", label: "Outlet", type: "text", required: true, placeholder: "Reuters" },
  { name: "title", label: "Article or page title", type: "text", required: true },
  { name: "url", label: "Link", type: "url", required: true, placeholder: "https://", help: "Must start with https://. Open it first to confirm it works." },
  { name: "kind", label: "Type", type: "select", options: ["news", "official"] },
  { name: "sort_order", label: "Display order", type: "number", placeholder: "1" },
];

const text = (value: unknown) => (value === null || value === undefined ? "" : String(value));

export function SiteManager({ canEdit }: SiteManagerProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Site manager</h2>
        <p className="text-sm text-slate-600">Manage the homepage alert feed, client videos, countries, cited news outlets and reader ratings.</p>
      </div>
      <Tabs defaultValue="alerts">
        <TabsList className="flex h-auto flex-wrap justify-start">
          <TabsTrigger value="alerts">Scam alerts</TabsTrigger>
          <TabsTrigger value="videos">Client videos</TabsTrigger>
          <TabsTrigger value="countries">Countries</TabsTrigger>
          <TabsTrigger value="sources">News outlets</TabsTrigger>
          <TabsTrigger value="ratings">Ratings</TabsTrigger>
          <TabsTrigger value="errors">Errors</TabsTrigger>
        </TabsList>
        <TabsContent value="alerts" className="mt-6">
          <RecordManager
            table="scam_alerts"
            title="Scam alerts"
            description="Alerts appear instantly on the homepage threat wire. Always link the official source."
            fields={alertFields}
            orderBy={{ column: "published_at", ascending: false }}
            defaults={{ severity: "advisory" }}
            summarize={(row) => ({ primary: text(row.title), secondary: `${text(row.severity)} · ${text(row.category)} · ${text(row.published_at).slice(0, 10)}` })}
            canEdit={canEdit}
          />
        </TabsContent>
        <TabsContent value="videos" className="mt-6">
          <RecordManager
            table="client_videos"
            title="Client videos"
            description="Only publish videos from real clients who agreed to share them. Avoid recovery amounts unless they are documented."
            fields={videoFields}
            orderBy={{ column: "sort_order", ascending: true }}
            summarize={(row) => ({ primary: text(row.title), secondary: `vimeo ${text(row.vimeo_id)} · ${text(row.country)}` })}
            canEdit={canEdit}
          />
        </TabsContent>
        <TabsContent value="countries" className="mt-6">
          <RecordManager
            table="countries_helped"
            title="Countries"
            description="Countries where you have worked with real clients. The homepage count updates automatically."
            fields={countryFields}
            orderBy={{ column: "sort_order", ascending: true }}
            summarize={(row) => ({ primary: text(row.country), secondary: `${text(row.country_code)} · ${text(row.focus)}` })}
            canEdit={canEdit}
          />
        </TabsContent>
        <TabsContent value="sources" className="mt-6">
          <RecordManager
            table="news_sources"
            title="News outlets"
            description="News coverage and official sources listed on the Scam Help page."
            fields={sourceFields}
            orderBy={{ column: "sort_order", ascending: true }}
            defaults={{ kind: "news" }}
            summarize={(row) => ({ primary: `${text(row.outlet)}: ${text(row.title)}`, secondary: `${text(row.kind)} · ${text(row.url)}` })}
            canEdit={canEdit}
          />
        </TabsContent>
        <TabsContent value="ratings" className="mt-6">
          <RatingsOverview />
        </TabsContent>
        <TabsContent value="errors" className="mt-6">
          <ErrorLogSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}