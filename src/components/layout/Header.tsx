import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import Image from "next/image";
import { Menu, MessageCircle, Search, FileText, Briefcase, Home, Info, Settings, Users, Star, Phone, FileQuestion, Shield, HelpCircle, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { getAllBlogPosts } from "@/services/cmsBlogService";
import type { Tables } from "@/integrations/supabase/types";
import { getWhatsAppUrl } from "@/lib/contactConfig";

type BlogPost = Tables<"blog_posts">;

// Services list for search
const SERVICES = [
  { title: "Cryptocurrency AML Compliance", slug: "services", description: "Sentry and Traveler solutions for compliance" },
  { title: "Blockchain Forensics", slug: "services", description: "Inspector tool for blockchain investigation" },
  { title: "Threat Intelligence", slug: "services", description: "Armada platform for threat detection" },
  { title: "De-Anonymization Tools", slug: "services", description: "Advanced tracking and tracing" },
  { title: "Ransomware Detection", slug: "services", description: "Identify and track ransomware transactions" },
  { title: "Scam Recovery Assistance", slug: "how-we-help-individuals", description: "Help for crypto fraud victims" },
];

export default function Header() {
  const whatsappUrl = getWhatsAppUrl("Hello, I need help with a crypto fraud case.");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [searchResults, setSearchResults] = useState<{
    blogs: BlogPost[];
    services: typeof SERVICES;
  }>({ blogs: [], services: [] });

  // Load blog posts on mount
  useEffect(() => {
    const loadBlogPosts = async () => {
      const data = await getAllBlogPosts();
      if (data) {
        // Only include published posts
        setBlogPosts(data.filter(post => post.status === "published"));
      }
    };
    loadBlogPosts();
  }, []);

  // Search function
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ blogs: [], services: [] });
      return;
    }

    const query = searchQuery.toLowerCase();

    // Search blog posts
    const matchingBlogs = blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        post.primary_keyword?.toLowerCase().includes(query) ||
        post.content?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query)
    );

    // Search services
    const matchingServices = SERVICES.filter(
      (service) =>
        service.title.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
    );

    setSearchResults({
      blogs: matchingBlogs.slice(0, 6), // Limit to 6 results
      services: matchingServices,
    });
  }, [searchQuery, blogPosts]);

  const hasResults = searchResults.blogs.length > 0 || searchResults.services.length > 0;

  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold text-slate-900 text-lg hover:text-blue-600 transition-colors shrink-0">
          Cipher Trace
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          <Link href="/" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Home
          </Link>
          <Link href="/about" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            About
          </Link>
          <Link href="/services" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Services
          </Link>
          <Link href="/case-studies" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Case Studies
          </Link>
          <Link href="/track-case" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Track Case
          </Link>
          <Link href="/resources" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Resources
          </Link>
          <Link href="/faq" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            FAQ
          </Link>
          <Link href="/contact" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Contact
          </Link>
        </nav>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex items-center flex-1 max-w-md">
          <Popover open={searchOpen} onOpenChange={setSearchOpen}>
            <PopoverTrigger asChild>
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search blog posts and services..."
                  className="w-full pl-9 pr-4 bg-slate-50 border-slate-200 focus:bg-white"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[400px] p-0" align="start">
              <Command>
                <CommandList>
                  {!searchQuery.trim() && (
                    <CommandEmpty>Start typing to search...</CommandEmpty>
                  )}
                  {searchQuery.trim() && !hasResults && (
                    <CommandEmpty>No results found.</CommandEmpty>
                  )}
                  
                  {searchResults.blogs.length > 0 && (
                    <CommandGroup heading="Blog Posts">
                      {searchResults.blogs.map((post) => (
                        <CommandItem
                          key={post.id}
                          onSelect={() => {
                            window.location.href = `/blog/${post.slug}`;
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="cursor-pointer"
                        >
                          {post.featured_image ? (
                            <div className="relative mr-3 h-10 w-10 shrink-0 overflow-hidden rounded-md">
                              <Image
                                src={post.featured_image}
                                alt={post.title}
                                fill
                                className="object-cover"
                                sizes="40px"
                              />
                            </div>
                          ) : (
                            <FileText className="mr-3 h-4 w-4 shrink-0 text-blue-600" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{post.title}</div>
                            {post.category && (
                              <div className="text-xs text-slate-500">{post.category}</div>
                            )}
                          </div>
                        </CommandItem>
                      ))}
                      <CommandItem
                        onSelect={() => {
                          window.location.href = `/blog?q=${encodeURIComponent(searchQuery)}`;
                          setSearchOpen(false);
                        }}
                        className="cursor-pointer text-blue-600 font-medium"
                      >
                        <ArrowRight className="mr-3 h-4 w-4 shrink-0" />
                        View all results for &quot;{searchQuery}&quot;
                      </CommandItem>
                    </CommandGroup>
                  )}

                  {searchResults.services.length > 0 && (
                    <CommandGroup heading="Services">
                      {searchResults.services.map((service) => (
                        <CommandItem
                          key={service.title}
                          onSelect={() => {
                            window.location.href = `/${service.slug}`;
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="cursor-pointer"
                        >
                          <Briefcase className="mr-2 h-4 w-4 text-blue-600" />
                          <div className="flex-1">
                            <div className="font-medium">{service.title}</div>
                            <div className="text-xs text-slate-500">{service.description}</div>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* Action Buttons - Desktop */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button asChild size="sm" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4 mr-1" />
              WhatsApp
            </a>
          </Button>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/report-scam">Report Fraud Case</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[380px] overflow-y-auto">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="mb-6 pb-4 border-b">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Menu
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">Navigate through Cipher Trace</p>
                </div>

                {/* Mobile Search */}
                <div className="mb-6">
                  <Popover>
                    <PopoverTrigger asChild>
                      <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          placeholder="Search blog posts & services..."
                          className="w-full pl-9 pr-4 bg-slate-50 border-slate-200"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </PopoverTrigger>
                    <PopoverContent className="w-[280px] sm:w-[340px] p-0" align="start">
                      <Command>
                        <CommandList>
                          {!searchQuery.trim() && (
                            <CommandEmpty>Start typing...</CommandEmpty>
                          )}
                          {searchQuery.trim() && !hasResults && (
                            <CommandEmpty>No results found.</CommandEmpty>
                          )}
                          
                          {searchResults.blogs.length > 0 && (
                            <CommandGroup heading="Blog Posts">
                              {searchResults.blogs.map((post) => (
                                <CommandItem
                                  key={post.id}
                                  onSelect={() => {
                                    window.location.href = `/blog/${post.slug}`;
                                    setMobileMenuOpen(false);
                                  }}
                                  className="cursor-pointer"
                                >
                                  <FileText className="mr-2 h-4 w-4 text-blue-600" />
                                  <span className="truncate text-sm">{post.title}</span>
                                </CommandItem>
                              ))}
                              <CommandItem
                                onSelect={() => {
                                  window.location.href = `/blog?q=${encodeURIComponent(searchQuery)}`;
                                  setMobileMenuOpen(false);
                                }}
                                className="cursor-pointer text-blue-600 font-medium text-sm"
                              >
                                <ArrowRight className="mr-2 h-4 w-4 shrink-0" />
                                View all results
                              </CommandItem>
                            </CommandGroup>
                          )}

                          {searchResults.services.length > 0 && (
                            <CommandGroup heading="Services">
                              {searchResults.services.map((service) => (
                                <CommandItem
                                  key={service.title}
                                  onSelect={() => {
                                    window.location.href = `/${service.slug}`;
                                    setMobileMenuOpen(false);
                                  }}
                                  className="cursor-pointer"
                                >
                                  <Briefcase className="mr-2 h-4 w-4 text-blue-600" />
                                  <span className="truncate text-sm">{service.title}</span>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          )}
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-1">
                  {/* Main Navigation Section */}
                  <div className="space-y-1">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Main
                    </p>
                    <Link 
                      href="/" 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                    >
                      <Home className="h-5 w-5" />
                      <span className="font-medium">Home</span>
                    </Link>
                    <Link 
                      href="/about" 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                    >
                      <Info className="h-5 w-5" />
                      <span className="font-medium">About Us</span>
                    </Link>
                    <Link 
                      href="/services" 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                    >
                      <Shield className="h-5 w-5" />
                      <span className="font-medium">Services</span>
                    </Link>
                    <Link 
                      href="/case-studies" 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                    >
                      <FileText className="h-5 w-5" />
                      <span className="font-medium">Case Studies</span>
                    </Link>
                    <Link 
                      href="/track-case" 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                    >
                      <Search className="h-5 w-5" />
                      <span className="font-medium">Track Case</span>
                    </Link>
                  </div>

                  {/* Resources Section */}
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                      Resources
                    </h3>
                    <div className="space-y-1">
                      <Link 
                        href="/reviews" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all duration-200 active:scale-95"
                      >
                        <Star className="h-5 w-5 text-amber-500" />
                        <div className="flex-1">
                          <span className="font-medium">Testimonials</span>
                          <p className="text-xs text-slate-500">Client success stories</p>
                        </div>
                      </Link>
                      <Link 
                        href="/resources" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all duration-200 active:scale-95"
                      >
                        <FileQuestion className="h-5 w-5 text-blue-600" />
                        <div className="flex-1">
                          <span className="font-medium">Blog & Resources</span>
                          <p className="text-xs text-slate-500">Security guides & articles</p>
                        </div>
                      </Link>
                      <Link 
                        href="/faq" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all duration-200 active:scale-95"
                      >
                        <HelpCircle className="h-5 w-5 text-green-600" />
                        <div className="flex-1">
                          <span className="font-medium">FAQ</span>
                          <p className="text-xs text-slate-500">Common questions answered</p>
                        </div>
                      </Link>
                    </div>
                  </div>

                  {/* Support Section */}
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                      Support
                    </h3>
                    <div className="space-y-1">
                      <Link 
                        href="/contact" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all duration-200 active:scale-95"
                      >
                        <Phone className="h-5 w-5 text-blue-600" />
                        <div className="flex-1">
                          <span className="font-medium">Contact Us</span>
                          <p className="text-xs text-slate-500">Get in touch with our team</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </nav>

                {/* Action Buttons - Sticky at Bottom */}
                <div className="pt-4 mt-auto border-t space-y-3">
                  <Button 
                    asChild 
                    className="w-full bg-green-600 hover:bg-green-700 h-12 text-base font-medium shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <Button 
                    asChild 
                    className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base font-medium shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Link href="/report-scam" onClick={() => setMobileMenuOpen(false)}>
                      Report Fraud Case
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}