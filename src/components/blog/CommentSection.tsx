import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface Comment {
  id: string;
  author_name: string;
  comment_text: string;
  created_at: string;
}

interface CommentSectionProps {
  blogPostId: string;
  initialComments: Comment[];
}

export function CommentSection({ blogPostId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.comment) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!formData.email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from("blog_comments")
        .insert({
          blog_post_id: blogPostId,
          author_name: formData.name,
          author_email: formData.email,
          comment_text: formData.comment,
        });

      if (error) throw error;

      setShowSuccess(true);
      setFormData({ name: "", email: "", comment: "" });
      
      setTimeout(() => setShowSuccess(false), 5000);

      toast.success("Comment submitted successfully! It will appear after moderation.");
    } catch (error) {
      console.error("Error submitting comment:", error);
      toast.error("Failed to submit comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 24) {
      return diffInHours === 0 ? "Just now" : `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }
  };

  return (
    <div className="mt-16 border-t border-slate-200 pt-12">
      {/* Comments Display */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-8">
          <MessageCircle className="h-7 w-7 text-blue-600" />
          <h2 className="text-3xl font-bold text-slate-900">
            Comments ({comments.length})
          </h2>
        </div>

        {comments.length === 0 ? (
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="py-12 text-center">
              <MessageCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 text-lg">
                Be the first to comment on this article!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {comments.map((comment) => (
              <Card key={comment.id} className="border-slate-200 hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {comment.author_name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-slate-900 text-lg">
                          {comment.author_name}
                        </h4>
                        <span className="text-sm text-slate-500">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed text-base">
                        {comment.comment_text}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Comment Form */}
      <Card className="border-blue-200 bg-blue-50/30">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-900 flex items-center gap-3">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            Leave a Comment
          </CardTitle>
        </CardHeader>
        <CardContent>
          {showSuccess ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                Comment Submitted Successfully!
              </h3>
              <p className="text-green-700">
                Your comment has been submitted and will appear after moderation.
                Thank you for your contribution!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="comment" className="block text-sm font-semibold text-slate-900 mb-2">
                  Your Comment *
                </label>
                <Textarea
                  id="comment"
                  placeholder="Share your thoughts, questions, or experiences..."
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  required
                  rows={5}
                  className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 resize-none"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-slate-600">
                  * All comments are moderated before publishing
                </p>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 h-auto text-base font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Post Comment
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}