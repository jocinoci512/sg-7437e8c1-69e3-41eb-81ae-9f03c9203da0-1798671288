import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { ArrowRight, Compass, FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getAllBlogPosts } from "@/services/cmsBlogService";
import type { Tables } from "@/integrations/supabase/types";

type BlogPost = Tables<"blog_posts">;

interface SitePage {
  title: string;
  href: string;
  description: string;
}

const SITE_PAGES: SitePage[] = [
  { title: "Report a scam", href: "/report-scam", description: "Start a case with your transaction details" },
  { title: "Scam reporting support", href: "/how-we-help-individuals", description: "Help for people affected by crypto fraud" },
  { title: "Blockchain tracing", href: "/services", description: "Following funds across wallets and exchanges" },
  { title: "Fraud investigation", href: "/services", description: "Evidence review and forensic reporting" },
  { title: "Compliance research", href: "/services", description: "AML, KYT and counterparty risk research" },
  { title: "Scam types", href: "/scam-types", description: "How common crypto scams work and their warning signs" },
  { title: "Glossary", href: "/glossary", description: "Blockchain, forensics and compliance terms explained" },
  { title: "Track a case", href: "/track-case", description: "Check the status of a submitted report" },
];

interface HeaderSearchProps {
  compact?: boolean;
  onNavigate?: () => void;
}

export function HeaderSearch({ compact = false, onNavigate }: HeaderSearchProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    let active = true;
    getAllBlogPosts().then((data) => {
      if (active && data) {
        setPosts(data.filter((post) => post.status === "published"));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { blogs: [] as BlogPost[], pages: [] as SitePage[] };
    return {
      blogs: posts
        .filter(
          (post) =>
            post.title.toLowerCase().includes(q) ||
            post.excerpt?.toLowerCase().includes(q) ||
            post.primary_keyword?.toLowerCase().includes(q) ||
            post.category?.toLowerCase().includes(q) ||
            post.content?.toLowerCase().includes(q)
        )
        .slice(0, 6),
      pages: SITE_PAGES.filter(
        (page) => page.title.toLowerCase().includes(q) || page.description.toLowerCase().includes(q)
      ),
    };
  }, [query, posts]);

  const hasQuery = query.trim().length > 0;
  const hasResults = results.blogs.length > 0 || results.pages.length > 0;

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(href);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative w-full">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search guides and pages"
            placeholder={compact ? "Search guides…" : "Search guides, scams, terms…"}
            className="h-9 w-full rounded-sm border-input bg-muted/60 pl-9 text-sm focus:bg-card"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent
        className={compact ? "w-[280px] p-0 sm:w-[340px]" : "w-[400px] p-0"}
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <Command shouldFilter={false}>
          <CommandList>
            {!hasQuery && <CommandEmpty>Start typing to search…</CommandEmpty>}
            {hasQuery && !hasResults && <CommandEmpty>No results found.</CommandEmpty>}

            {results.blogs.length > 0 && (
              <CommandGroup heading="Guides">
                {results.blogs.map((post) => (
                  <CommandItem key={post.id} value={post.slug} onSelect={() => go(`/blog/${post.slug}`)} className="cursor-pointer">
                    {post.featured_image ? (
                      <div className="relative mr-3 h-9 w-9 shrink-0 overflow-hidden rounded-sm">
                        <Image src={post.featured_image} alt="" fill className="object-cover" sizes="36px" />
                      </div>
                    ) : (
                      <FileText aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-primary" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{post.title}</div>
                      {post.category && <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{post.category}</div>}
                    </div>
                  </CommandItem>
                ))}
                <CommandItem
                  value="all-results"
                  onSelect={() => go(`/blog?q=${encodeURIComponent(query)}`)}
                  className="cursor-pointer font-medium text-primary"
                >
                  <ArrowRight aria-hidden="true" className="mr-3 h-4 w-4 shrink-0" />
                  View all results for &quot;{query}&quot;
                </CommandItem>
              </CommandGroup>
            )}

            {results.pages.length > 0 && (
              <CommandGroup heading="Pages">
                {results.pages.map((page) => (
                  <CommandItem key={page.title} value={page.title} onSelect={() => go(page.href)} className="cursor-pointer">
                    <Compass aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-primary" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{page.title}</div>
                      <div className="truncate text-xs text-muted-foreground">{page.description}</div>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}