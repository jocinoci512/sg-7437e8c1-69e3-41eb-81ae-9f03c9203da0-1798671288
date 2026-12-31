import Image from "next/image";
import { Calendar, User } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import type { Tables } from "@/integrations/supabase/types";

type BlogPost = Tables<"blog_posts">;
type BlogAuthor = Tables<"blog_authors">;
type FaqItem = Tables<"faq_items">;

export interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  featured_image: string | null;
  read_time: number;
  published_at: string;
}

interface PreviewArticleBodyProps {
  post: BlogPost;
  author: BlogAuthor | null;
  faqs: FaqItem[];
  relatedPosts?: RelatedPost[];
}

export function PreviewArticleBody({ post, author, faqs, relatedPosts = [] }: PreviewArticleBodyProps) {
  const toc = Array.isArray(post.table_of_contents)
    ? (post.table_of_contents as unknown as { id: string; title: string }[])
    : [];

  return (
    <div className="bg-white">
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-sm text-amber-800">
        Draft Preview and Not publicly visible
      </div>

      {post.featured_image && (
        <div className="relative w-full h-64 md:h-96">
          <Image src={post.featured_image} alt={post.featured_image_alt || post.title} fill className="object-cover" priority />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-4">
          {post.category && <Badge variant="outline">{post.category}</Badge>}
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(post.created_at).toLocaleDateString()}
          </span>
          {author && (
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {author.name}
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{post.title}</h1>

        {toc.length > 0 && (
          <div className="border rounded-lg p-4 mb-8 bg-slate-50">
            <p className="font-semibold text-slate-900 mb-2">Table of Contents</p>
            <ul className="space-y-1">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-blue-600 hover:underline text-sm">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />

        {faqs.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible>
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}

        {author && (
          <div className="mt-10 border-t pt-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
              {author.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium text-slate-900">{author.name}</p>
            </div>
          </div>
        )}

        {relatedPosts.length > 0 && <RelatedPosts posts={relatedPosts} />}
      </div>
    </div>
  );
}