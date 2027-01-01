import Head from "next/head";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import AdminLayout from "@/components/admin/AdminLayout";
import AnalyticsSection from "@/components/admin/AnalyticsSection";
import { MessagesSection } from "@/components/admin/MessagesSection";
import AuditLogSection from "@/components/admin/AuditLogSection";
import { SiteManager } from "@/components/admin/SiteManager";
import { RecordManager } from "@/components/admin/RecordManager";
import { Shield, FileText, Image as ImageIcon, Search, BarChart3, Plus, Edit, Trash2, Save, Upload, Inbox, Loader2, History, Eye, Radio, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as cmsContentService from "@/services/cmsContentService";
import * as cmsBlogService from "@/services/cmsBlogService";
import * as cmsMediaService from "@/services/cmsMediaService";
import * as cmsSeoService from "@/services/cmsSeoService";
import * as cmsAuditService from "@/services/cmsAuditService";
import { authService } from "@/services/authService";
import type { AdminRole } from "@/services/authService";
import type { Tables } from "@/integrations/supabase/types";

type WebsiteContent = Tables<"website_content">;
type BlogPost = Tables<"blog_posts">;
type MediaItem = Tables<"media_library">;
type PageSEO = Tables<"page_seo">;

export default function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [roleChecked, setRoleChecked] = useState(false);
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [authLoading, setAuthLoading] = useState(false);
  const { toast } = useToast();

  const [contentSections, setContentSections] = useState<WebsiteContent[]>([]);
  const [selectedContent, setSelectedContent] = useState<WebsiteContent | null>(null);
  const [contentLoading, setContentLoading] = useState(true);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [blogFormData, setBlogFormData] = useState({
    title: "",
    slug: "",
    content: "",
    featured_image: "",
    category: "",
    author_name: "Cipher Trace Team",
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
    status: "draft" as "draft" | "published" | "unpublished"
  });
  const [blogLoading, setBlogLoading] = useState(true);

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [mediaLoading, setMediaLoading] = useState(true);

  const [seoPages, setSeoPages] = useState<PageSEO[]>([]);
  const [selectedSeo, setSelectedSeo] = useState<PageSEO | null>(null);
  const [seoLoading, setSeoLoading] = useState(true);

  useEffect(() => {
    authService.getCurrentSession().then((session) => {
      setIsAuthenticated(!!session);
      setAuthChecked(true);
    });

    const { data: listener } = authService.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);

    const { error } = await authService.signIn(authForm.email, authForm.password);
    if (error) {
      toast({ title: "Login Failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Login Successful", description: "Checking your admin access..." });
    }
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await authService.signOut();
    setIsAuthenticated(false);
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setAdminRole(null);
      setRoleChecked(false);
      return;
    }
    let active = true;
    authService.getAdminRole().then((role) => {
      if (!active) return;
      setAdminRole(role);
      setRoleChecked(true);
      if (role) {
        loadContentSections();
        loadBlogPosts();
        loadMediaItems();
        loadSeoPages();
      }
    });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const loadContentSections = async () => {
    setContentLoading(true);
    const result = await cmsContentService.getAllContent();
    if (result) setContentSections(result);
    setContentLoading(false);
  };

  const loadBlogPosts = async () => {
    setBlogLoading(true);
    const result = await cmsBlogService.getAllBlogPosts();
    if (result) setBlogPosts(result);
    setBlogLoading(false);
  };

  const loadMediaItems = async () => {
    setMediaLoading(true);
    const result = await cmsMediaService.getAllMedia();
    if (result) setMediaItems(result);
    setMediaLoading(false);
  };

  const loadSeoPages = async () => {
    setSeoLoading(true);
    const result = await cmsSeoService.getAllSEO();
    if (result) setSeoPages(result);
    setSeoLoading(false);
  };

  const handleUpdateContent = async (content: WebsiteContent) => {
    const result = await cmsContentService.updateContentSection(content.id, {
      content_text: content.content_text
    });
    if (result.success) {
      toast({ title: "Content Updated", description: "Website content saved successfully" });
      cmsAuditService.logAction("update", "website_content", content.id, { section_key: content.section_key });
      loadContentSections();
      setSelectedContent(null);
    } else {
      toast({ title: "Update Failed", description: result.error || "Failed to update content", variant: "destructive" });
    }
  };

  const handleCreateBlogPost = async () => {
    const result = await cmsBlogService.createBlogPost(blogFormData);
    if (result.success) {
      toast({ title: "Blog Post Created", description: "Your blog post has been created successfully" });
      cmsAuditService.logAction("create", "blog_post", result.data?.id, { title: blogFormData.title, slug: blogFormData.slug });
      loadBlogPosts();
      resetBlogForm();
    } else {
      toast({ title: "Creation Failed", description: result.error || "Failed to create blog post", variant: "destructive" });
    }
  };

  const handleUpdateBlogPost = async () => {
    if (!selectedBlogPost) return;
    const result = await cmsBlogService.updateBlogPost(selectedBlogPost.id, blogFormData);
    if (result.success) {
      toast({ title: "Blog Post Updated", description: "Changes saved successfully" });
      cmsAuditService.logAction("update", "blog_post", selectedBlogPost.id, { title: blogFormData.title });
      loadBlogPosts();
      setSelectedBlogPost(null);
      resetBlogForm();
    } else {
      toast({ title: "Update Failed", description: result.error || "Failed to update blog post", variant: "destructive" });
    }
  };

  const handleDeleteBlogPost = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    const result = await cmsBlogService.deleteBlogPost(id);
    if (result.success) {
      toast({ title: "Blog Post Deleted", description: "Post removed successfully" });
      cmsAuditService.logAction("delete", "blog_post", id);
      loadBlogPosts();
    } else {
      toast({ title: "Deletion Failed", description: result.error || "Failed to delete blog post", variant: "destructive" });
    }
  };

  const handlePublishToggle = async (post: BlogPost) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    const result = await cmsBlogService.updateBlogPost(post.id, { status: newStatus });
    if (result.success) {
      toast({ title: newStatus === "published" ? "Post Published" : "Post Unpublished", description: `Blog post is now ${newStatus}` });
      cmsAuditService.logAction(newStatus === "published" ? "publish" : "unpublish", "blog_post", post.id, { title: post.title });
      loadBlogPosts();
    }
  };

  const resetBlogForm = () => {
    setBlogFormData({
      title: "",
      slug: "",
      content: "",
      featured_image: "",
      category: "",
      author_name: "Cipher Trace Team",
      seo_title: "",
      seo_description: "",
      seo_keywords: "",
      status: "draft"
    });
  };

  const selectBlogPostForEdit = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setBlogFormData({
      title: post.title,
      slug: post.slug,
      content: post.content,
      featured_image: post.featured_image || "",
      category: post.category || "",
      author_name: post.author_name || "Cipher Trace Team",
      seo_title: post.seo_title || "",
      seo_description: post.seo_description || "",
      seo_keywords: post.seo_keywords || "",
      status: (post.status as "draft" | "published" | "unpublished") || "draft"
    });
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    const result = await cmsMediaService.uploadMedia(file, file.name.replace(/\.[^/.]+$/, ""));
    if (result.success && result.data) {
      toast({ title: "Upload Successful", description: "Image uploaded to media library" });
      cmsAuditService.logAction("upload", "media", result.data.id, { file_name: file.name });
      loadMediaItems();
    } else {
      toast({ title: "Upload Failed", description: result.error || "Failed to upload image", variant: "destructive" });
    }
    setUploadingMedia(false);
  };

  const handleDeleteMedia = async (id: string) => {
    if (!confirm("Delete this image from media library?")) return;
    const result = await cmsMediaService.deleteMedia(id);
    if (result.success) {
      toast({ title: "Media Deleted", description: "Image removed from library" });
      cmsAuditService.logAction("delete", "media", id);
      loadMediaItems();
    } else {
      toast({ title: "Deletion Failed", description: result.error || "Failed to delete media", variant: "destructive" });
    }
  };

  const handleUpdateSeo = async (seo: PageSEO) => {
    const result = await cmsSeoService.upsertPageSEO({
      page_slug: seo.page_slug,
      seo_title: seo.seo_title,
      seo_description: seo.seo_description,
      seo_keywords: seo.seo_keywords || undefined,
      og_image: seo.og_image || undefined
    });
    if (result.success) {
      toast({ title: "SEO Updated", description: "Page SEO settings saved successfully" });
      cmsAuditService.logAction("update", "page_seo", seo.id, { page_slug: seo.page_slug });
      loadSeoPages();
      setSelectedSeo(null);
    } else {
      toast({ title: "Update Failed", description: result.error || "Failed to update SEO", variant: "destructive" });
    }
  };

  const isViewer = adminRole === "viewer";
  const isSuperAdmin = adminRole === "super_admin";
  const canSeeSensitive = adminRole === "super_admin" || adminRole === "editor";

  if (!authChecked) {
    return (
      <>
        <Head>
          <title>Admin Login - Cipher Trace</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-white animate-spin" />
        </div>
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Head>
          <title>Admin Login - Cipher Trace</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>

        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl">Admin Access</CardTitle>
              <CardDescription>Secure login to the Cipher Trace CMS dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    className="mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    className="mt-1"
                    minLength={6}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={authLoading}>
                  {authLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  if (!roleChecked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-white animate-spin" />
      </div>
    );
  }

  if (!adminRole) {
    return (
      <>
        <Head>
          <title>Access denied - Cipher Trace</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 flex items-center justify-center p-4">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <div className="mx-auto mb-4 w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl">Access denied</CardTitle>
              <CardDescription>
                This account is signed in but does not have admin access. Ask a super admin to add you.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button onClick={handleLogout} className="w-full bg-blue-600 hover:bg-blue-700">Sign out</Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/">Back to website</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>CMS Dashboard - Cipher Trace</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <AdminLayout onLogout={handleLogout} adminRole={adminRole}>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Content Management System</h1>
            <p className="text-slate-600 mt-2">Manage all website content, blog posts, media, and SEO settings</p>
          </div>

          <Tabs defaultValue="content" className="space-y-6">
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
              <TabsTrigger value="content" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Content
              </TabsTrigger>
              <TabsTrigger value="site" className="flex items-center gap-2">
                <Radio className="h-4 w-4" />
                Site
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                Client Videos
              </TabsTrigger>
              <TabsTrigger value="testimonials" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Testimonials
              </TabsTrigger>
              <TabsTrigger value="scam-reports" className="flex items-center gap-2">
                <Inbox className="h-4 w-4" />
                Scam Reports
              </TabsTrigger>
              <TabsTrigger value="blog" className="flex items-center gap-2">
                <Edit className="h-4 w-4" />
                Blog
              </TabsTrigger>
              <TabsTrigger value="media" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Media
              </TabsTrigger>
              <TabsTrigger value="seo" className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                SEO
              </TabsTrigger>
              {canSeeSensitive && (
                <TabsTrigger value="messages" className="flex items-center gap-2">
                  <Inbox className="h-4 w-4" />
                  Messages
                </TabsTrigger>
              )}
              {canSeeSensitive && (
                <TabsTrigger value="analytics" className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Analytics
                </TabsTrigger>
              )}
              {isSuperAdmin && (
                <TabsTrigger value="audit" className="flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Audit Log
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="content">
              <Card>
                <CardHeader>
                  <CardTitle>Website Content Editor</CardTitle>
                  <CardDescription>
                    Edit text content across all website pages. Changes will appear on the live site immediately.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {contentLoading ? (
                    <div className="text-center py-8">Loading content sections...</div>
                  ) : contentSections.length === 0 ? (
                    <div className="text-center py-8 text-slate-600">
                      No content sections found. Content sections will be created automatically when pages are loaded.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {contentSections.map((section) => (
                        <div key={section.id} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-slate-900">{section.section_key}</h3>
                              <p className="text-sm text-slate-600">Page: {section.page_name}</p>
                            </div>
                            <Badge variant="secondary">{section.section_type}</Badge>
                          </div>

                          {selectedContent?.id === section.id ? (
                            <div className="space-y-3">
                              <Textarea
                                value={selectedContent.content_text || ""}
                                onChange={(e) => setSelectedContent({ ...selectedContent, content_text: e.target.value })}
                                rows={4}
                                className="w-full"
                              />
                              <div className="flex gap-2">
                                <Button onClick={() => handleUpdateContent(selectedContent)} size="sm" className="bg-blue-600 hover:bg-blue-700">
                                  <Save className="h-4 w-4 mr-2" />
                                  Save Changes
                                </Button>
                                <Button onClick={() => setSelectedContent(null)} size="sm" variant="outline">
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <p className="text-sm text-slate-700">{section.content_text}</p>
                              {!isViewer && (
                                <Button onClick={() => setSelectedContent(section)} size="sm" variant="outline">
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="blog">
              <div className="space-y-6">
                {!isViewer && (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedBlogPost ? "Edit Blog Post" : "Create New Blog Post"}</CardTitle>
                    <CardDescription>
                      {selectedBlogPost ? "Update your blog post details" : "Add a new article to your blog"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="blog-title">Post Title *</Label>
                          <Input
                            id="blog-title"
                            value={blogFormData.title}
                            onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                            placeholder="Enter post title"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="blog-slug">URL Slug *</Label>
                          <Input
                            id="blog-slug"
                            value={blogFormData.slug}
                            onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                            placeholder="url-friendly-slug"
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="blog-content">Main Content (HTML/Markdown) *</Label>
                        <Textarea
                          id="blog-content"
                          value={blogFormData.content}
                          onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                          placeholder="Write your blog post content here..."
                          rows={8}
                          className="mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="blog-category">Category</Label>
                          <Input
                            id="blog-category"
                            value={blogFormData.category}
                            onChange={(e) => setBlogFormData({ ...blogFormData, category: e.target.value })}
                            placeholder="Security, Blockchain, etc."
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="blog-author">Author</Label>
                          <Input
                            id="blog-author"
                            value={blogFormData.author_name}
                            onChange={(e) => setBlogFormData({ ...blogFormData, author_name: e.target.value })}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="blog-image">Featured Image URL</Label>
                        <Input
                          id="blog-image"
                          value={blogFormData.featured_image}
                          onChange={(e) => setBlogFormData({ ...blogFormData, featured_image: e.target.value })}
                          placeholder="https://example.com/image.jpg"
                          className="mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="seo-title">SEO Title</Label>
                          <Input
                            id="seo-title"
                            value={blogFormData.seo_title}
                            onChange={(e) => setBlogFormData({ ...blogFormData, seo_title: e.target.value })}
                            placeholder="SEO-optimized title"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="seo-desc">SEO Description</Label>
                          <Input
                            id="seo-desc"
                            value={blogFormData.seo_description}
                            onChange={(e) => setBlogFormData({ ...blogFormData, seo_description: e.target.value })}
                            placeholder="Meta description for search engines"
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="seo-keywords">SEO Keywords</Label>
                        <Input
                          id="seo-keywords"
                          value={blogFormData.seo_keywords}
                          onChange={(e) => setBlogFormData({ ...blogFormData, seo_keywords: e.target.value })}
                          placeholder="crypto, scams, recovery (comma separated)"
                          className="mt-1"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <Label htmlFor="blog-status">Status:</Label>
                        <Select
                          value={blogFormData.status}
                          onValueChange={(value: "draft" | "published" | "unpublished") => setBlogFormData({ ...blogFormData, status: value })}
                        >
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="unpublished">Unpublished</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex gap-2 pt-4">
                        {selectedBlogPost ? (
                          <>
                            {!isViewer && (
                            <Button onClick={handleUpdateBlogPost} className="bg-blue-600 hover:bg-blue-700">
                              <Save className="h-4 w-4 mr-2" />
                              Update Post
                            </Button>
                            )}
                            {!isViewer && (
                            <Button
                              onClick={() => {
                                setSelectedBlogPost(null);
                                resetBlogForm();
                              }}
                              variant="outline"
                            >
                              Cancel
                            </Button>
                            )}
                          </>
                        ) : (
                          <Button onClick={handleCreateBlogPost} className="bg-blue-600 hover:bg-blue-700">
                            <Plus className="h-4 w-4 mr-2" />
                            Create Post
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle>All Blog Posts</CardTitle>
                    <CardDescription>Manage your published and draft posts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {blogLoading ? (
                      <div className="text-center py-8">Loading blog posts...</div>
                    ) : blogPosts.length === 0 ? (
                      <div className="text-center py-8 text-slate-600">
                        No blog posts yet. Create your first post above!
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {blogPosts.map((post) => (
                          <div key={post.id} className="border rounded-lg p-4 flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="font-medium text-slate-900">{post.title}</h3>
                              <p className="text-sm text-slate-600 mt-1">/{post.slug}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant={post.status === "published" ? "default" : "secondary"}>
                                  {post.status}
                                </Badge>
                                {post.category && <Badge variant="outline">{post.category}</Badge>}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={post.status === "published"}
                                onCheckedChange={() => handlePublishToggle(post)}
                                disabled={isViewer}
                              />
                              <Button asChild size="sm" variant="outline" title="Preview draft as it will appear when published">
                                <Link href={`/admin/preview/${post.slug}`} target="_blank" rel="noopener noreferrer">
                                  <Eye className="h-4 w-4" />
                                </Link>
                              </Button>
                              {!isViewer && (
                                <Button onClick={() => selectBlogPostForEdit(post)} size="sm" variant="outline">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              )}
                              {isSuperAdmin && (
                                <Button
                                  onClick={() => handleDeleteBlogPost(post.id)}
                                  size="sm"
                                  variant="outline"
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="media">
              <Card>
                <CardHeader>
                  <CardTitle>Media Library</CardTitle>
                  <CardDescription>
                    Upload and manage images for your website and blog posts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {!isViewer && (
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                      <Upload className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                      <Label htmlFor="media-upload" className="cursor-pointer">
                        <span className="text-blue-600 hover:text-blue-700 font-medium">
                          Click to upload
                        </span>
                        <span className="text-slate-600"> or drag and drop</span>
                      </Label>
                      <p className="text-sm text-slate-500 mt-2">PNG, JPG, GIF up to 10MB</p>
                      <Input
                        id="media-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleMediaUpload}
                        className="hidden"
                        disabled={uploadingMedia}
                      />
                    </div>
                    )}

                    {mediaLoading ? (
                      <div className="text-center py-8">Loading media library...</div>
                    ) : mediaItems.length === 0 ? (
                      <div className="text-center py-8 text-slate-600">
                        No images uploaded yet. Upload your first image above!
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {mediaItems.map((item) => (
                          <div key={item.id} className="border rounded-lg overflow-hidden">
                            <div className="aspect-square bg-slate-100 flex items-center justify-center">
                              <img
                                src={item.file_url}
                                alt={item.alt_text || item.file_name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-3 space-y-2">
                              <p className="text-sm font-medium text-slate-900 truncate">{item.file_name}</p>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="flex-1 text-xs"
                                  onClick={() => {
                                    navigator.clipboard.writeText(item.file_url);
                                    toast({ title: "URL Copied", description: "Image URL copied to clipboard" });
                                  }}
                                >
                                  Copy URL
                                </Button>
                                {isSuperAdmin && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-red-600 hover:text-red-700"
                                  onClick={() => handleDeleteMedia(item.id)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="seo">
              <Card>
                <CardHeader>
                  <CardTitle>SEO Settings</CardTitle>
                  <CardDescription>
                    Manage meta tags and SEO settings for all pages
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {seoLoading ? (
                    <div className="text-center py-8">Loading SEO settings...</div>
                  ) : seoPages.length === 0 ? (
                    <div className="text-center py-8 text-slate-600">
                      No SEO settings found. Settings will be created automatically for new pages.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {seoPages.map((seo) => (
                        <div key={seo.id} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-slate-900">/{seo.page_slug}</h3>
                            </div>
                          </div>

                          {selectedSeo?.id === seo.id ? (
                            <div className="space-y-3">
                              <div>
                                <Label>Meta Title</Label>
                                <Input
                                  value={selectedSeo.seo_title || ""}
                                  onChange={(e) => setSelectedSeo({ ...selectedSeo, seo_title: e.target.value })}
                                  className="mt-1"
                                />
                              </div>
                              <div>
                                <Label>Meta Description</Label>
                                <Textarea
                                  value={selectedSeo.seo_description || ""}
                                  onChange={(e) => setSelectedSeo({ ...selectedSeo, seo_description: e.target.value })}
                                  rows={2}
                                  className="mt-1"
                                />
                              </div>
                              <div>
                                <Label>Keywords (comma-separated)</Label>
                                <Input
                                  value={selectedSeo.seo_keywords || ""}
                                  onChange={(e) => setSelectedSeo({ ...selectedSeo, seo_keywords: e.target.value })}
                                  className="mt-1"
                                />
                              </div>
                              <div>
                                <Label>OG Image URL</Label>
                                <Input
                                  value={selectedSeo.og_image || ""}
                                  onChange={(e) => setSelectedSeo({ ...selectedSeo, og_image: e.target.value })}
                                  className="mt-1"
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button onClick={() => handleUpdateSeo(selectedSeo)} size="sm" className="bg-blue-600 hover:bg-blue-700">
                                  <Save className="h-4 w-4 mr-2" />
                                  Save SEO
                                </Button>
                                <Button onClick={() => setSelectedSeo(null)} size="sm" variant="outline">
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <p className="text-sm text-slate-700"><strong>Title:</strong> {seo.seo_title}</p>
                              <p className="text-sm text-slate-700"><strong>Description:</strong> {seo.seo_description}</p>
                              {seo.seo_keywords && (
                                <p className="text-sm text-slate-700"><strong>Keywords:</strong> {seo.seo_keywords}</p>
                              )}
                              {!isViewer && (
                                <Button onClick={() => setSelectedSeo(seo)} size="sm" variant="outline">
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit SEO
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="messages">
              {canSeeSensitive && <MessagesSection />}
            </TabsContent>

            <TabsContent value="analytics">
              {canSeeSensitive && <AnalyticsSection />}
            </TabsContent>

            <TabsContent value="audit">
              {isSuperAdmin && <AuditLogSection />}
            </TabsContent>

            <TabsContent value="site">
              <SiteManager canEdit={!isViewer} />
            </TabsContent>

            <TabsContent value="videos">
              <RecordManager
                table="client_videos"
                title="Client Video Testimonials"
                description="Add real, consented video testimonials from clients. Each entry needs a Vimeo video ID. New entries are hidden from the homepage until you publish them."
                fields={[
                  { name: "title", label: "Title", type: "text", required: true, maxLength: 120, placeholder: "How we helped recover a pig-butchering loss" },
                  { name: "vimeo_id", label: "Vimeo video ID", type: "text", required: true, pattern: /^[0-9]+$/, patternMessage: "Enter the numeric Vimeo ID only, e.g. 824804225 — not the full link.", placeholder: "e.g. 824804225", help: "The numeric ID from the Vimeo video URL, not the full link." },
                  { name: "scam_type", label: "Scam type", type: "text", maxLength: 80, placeholder: "Pig-butchering, romance scam, fake exchange..." },
                  { name: "country", label: "Client country", type: "text", maxLength: 60, placeholder: "Kenya" },
                  { name: "country_code", label: "Country code (ISO 2-letter)", type: "text", pattern: /^[A-Za-z]{2}$/, patternMessage: "Use a 2-letter ISO country code, e.g. KE.", maxLength: 2, placeholder: "KE" },
                  { name: "description", label: "Description", type: "textarea", maxLength: 500, placeholder: "Brief, factual context for this story" },
                  { name: "sort_order", label: "Sort order", type: "number", min: 0, max: 999, placeholder: "0" }
                ]}
                orderBy={{ column: "sort_order", ascending: true }}
                defaults={{ sort_order: "0" }}
                summarize={(row) => ({
                  primary: String(row.title ?? ""),
                  secondary: [row.country, row.vimeo_id].filter(Boolean).join(" · ")
                })}
                canEdit={!isViewer}
              />
            </TabsContent>

            <TabsContent value="testimonials">
              <RecordManager
                table="client_testimonials"
                title="Client Testimonials"
                description="Add real, consented written testimonials. Use a first name and last initial or a country label instead of a full name unless the client agreed to be fully named. New entries are hidden from the homepage until you publish them."
                fields={[
                  { name: "client_label", label: "Client label", type: "text", required: true, minLength: 2, maxLength: 80, placeholder: "Amara K., Lagos" },
                  { name: "quote", label: "Quote", type: "textarea", required: true, minLength: 20, maxLength: 600, placeholder: "What the client actually said, verified by you" },
                  { name: "country", label: "Country", type: "text", maxLength: 60, placeholder: "Nigeria" },
                  { name: "scam_type", label: "Scam type", type: "text", maxLength: 80, placeholder: "Fake exchange, romance scam, pig-butchering..." },
                  { name: "sort_order", label: "Sort order", type: "number", min: 0, max: 999, placeholder: "0" }
                ]}
                orderBy={{ column: "sort_order", ascending: true }}
                defaults={{ sort_order: "0" }}
                summarize={(row) => ({
                  primary: String(row.client_label ?? ""),
                  secondary: [row.country, row.scam_type].filter(Boolean).join(" · ")
                })}
                canEdit={!isViewer}
              />
            </TabsContent>

            <TabsContent value="scam-reports">
              <RecordManager
                table="scam_type_submissions"
                title="New Scam Type Reports"
                description="Scam types visitors have reported that aren't covered yet. Update status as you review and add them to the scam-types page."
                fields={[
                  { name: "scam_name", label: "Scam name", type: "text", required: true, maxLength: 120, placeholder: "e.g. Fake rental deposit scam" },
                  { name: "description", label: "Description", type: "textarea", required: true, minLength: 10, maxLength: 1000, placeholder: "What the visitor described" },
                  { name: "how_it_works", label: "How it works", type: "textarea", maxLength: 1000, placeholder: "The mechanics as reported" },
                  { name: "warning_signs", label: "Warning signs", type: "textarea", maxLength: 1000, placeholder: "Red flags mentioned" },
                  { name: "category_guess", label: "Category", type: "text", maxLength: 80, placeholder: "Crypto, romance, banking..." },
                  { name: "submitter_email", label: "Submitter email", type: "text", maxLength: 200, placeholder: "Optional" },
                  { name: "status", label: "Status", type: "select", options: ["new", "reviewing", "added", "rejected"] }
                ]}
                orderBy={{ column: "created_at", ascending: false }}
                defaults={{ status: "new" }}
                summarize={(row) => ({
                  primary: String(row.scam_name ?? ""),
                  secondary: [row.status, row.category_guess].filter(Boolean).join(" · ")
                })}
                canEdit={!isViewer}
              />
            </TabsContent>
          </Tabs>
        </div>
      </AdminLayout>
    </>
  );
}