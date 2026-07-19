import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { Search, AlertCircle, CheckCircle, Clock, FileText, Shield, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type CaseStatus = "pending" | "reviewing" | "investigating" | "resolved" | "closed";

interface FraudReport {
  id: string;
  reference_id: string;
  full_name: string;
  email: string;
  fraud_type: string;
  amount_lost: string;
  currency: string;
  date_of_incident: string;
  status: CaseStatus;
  created_at: string;
  updated_at: string;
}

interface StatusUpdate {
  update_time: string;
  event_type: string;
  event_description: string;
  status: string;
}

export default function TrackCase() {
  const [referenceId, setReferenceId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [caseData, setCaseData] = useState<FraudReport | null>(null);
  const [timeline, setTimeline] = useState<StatusUpdate[]>([]);
  const [error, setError] = useState("");

  const statusConfig: Record<CaseStatus, { label: string; color: string; icon: React.ReactNode; description: string }> = {
    pending: {
      label: "Pending Review",
      color: "bg-yellow-100 text-yellow-800 border-yellow-300",
      icon: <Clock className="h-4 w-4" />,
      description: "Your case has been received and is awaiting initial review by our forensics team."
    },
    reviewing: {
      label: "Under Review",
      color: "bg-blue-100 text-blue-800 border-blue-300",
      icon: <FileText className="h-4 w-4" />,
      description: "Our team is actively reviewing the evidence and blockchain transactions you provided."
    },
    investigating: {
      label: "Active Investigation",
      color: "bg-purple-100 text-purple-800 border-purple-300",
      icon: <Search className="h-4 w-4" />,
      description: "Our blockchain forensics team is conducting a detailed investigation to trace your funds."
    },
    resolved: {
      label: "Resolved",
      color: "bg-green-100 text-green-800 border-green-300",
      icon: <CheckCircle className="h-4 w-4" />,
      description: "Your case has been resolved. We've sent you a detailed report via email."
    },
    closed: {
      label: "Closed",
      color: "bg-slate-100 text-slate-800 border-slate-300",
      icon: <Shield className="h-4 w-4" />,
      description: "This case has been closed. If you have new information, please submit a new report."
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!referenceId.trim()) {
      setError("Please enter a reference ID");
      return;
    }

    setIsLoading(true);
    setError("");
    setCaseData(null);
    setTimeline([]);

    try {
      // Fetch fraud report by reference ID
      const { data: report, error: reportError } = await supabase
        .from("fraud_reports")
        .select("*")
        .eq("reference_id", referenceId.trim().toUpperCase())
        .single();

      if (reportError) {
        if (reportError.code === "PGRST116") {
          setError("Case not found. Please check your reference ID and try again.");
        } else {
          throw reportError;
        }
        return;
      }

      setCaseData(report as FraudReport);

      // Fetch case timeline
      const { data: timelineData, error: timelineError } = await supabase
        .rpc("get_case_timeline", { case_reference_id: referenceId.trim().toUpperCase() });

      if (timelineError) {
        console.error("Timeline error:", timelineError);
      } else {
        setTimeline(timelineData || []);
      }

      toast({
        title: "Case Found",
        description: `Retrieved case ${referenceId.toUpperCase()}`,
      });

    } catch (err: unknown) {
      console.error("Lookup error:", err);
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      setError(`Failed to retrieve case: ${errorMessage}`);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to retrieve case information. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getNextSteps = (status: CaseStatus) => {
    const steps: Record<CaseStatus, string[]> = {
      pending: [
        "Our team will review your case within 24-48 hours",
        "You will receive an email confirmation once review begins",
        "Ensure you check your email (including spam folder) regularly"
      ],
      reviewing: [
        "Our forensics team is analyzing the blockchain transactions",
        "We may contact you for additional information",
        "Average review time: 3-5 business days"
      ],
      investigating: [
        "Advanced blockchain tracing is in progress",
        "We're working with law enforcement and exchanges",
        "You'll receive updates via email as progress is made"
      ],
      resolved: [
        "Check your email for the detailed investigation report",
        "Review the recovery options and recommendations provided",
        "Contact us if you have questions about the findings"
      ],
      closed: [
        "This case has been finalized",
        "If you have new evidence, submit a new fraud report",
        "Contact support@cipherstracers.com for assistance"
      ]
    };

    return steps[status] || [];
  };

  return (
    <>
      <Head>
        <title>Track Your Case | Cipher Trace Fraud Investigation Status</title>
        <meta name="description" content="Track your fraud report case status with Cipher Trace. Enter your reference ID to view investigation progress, timeline, and next steps." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://cipherstracers.com/track-case" />
      </Head>

      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white py-20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAyYy0yLjIxIDAtNCAxLjc5LTQgNHMxLjc5IDQgNCA0IDQtMS43OSA0LTQtMS43OS00LTQtNHoiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-10"></div>
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto text-center">
                <Shield className="h-16 w-16 mx-auto mb-6 text-blue-400" />
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Track Your Case Status
                </h1>
                <p className="text-xl text-blue-100">
                  Enter your reference ID to view your fraud investigation progress and timeline
                </p>
              </div>
            </div>
          </section>

          {/* Lookup Form Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Search className="h-5 w-5 text-blue-600" />
                      Case Lookup
                    </CardTitle>
                    <CardDescription>
                      Enter the reference ID from your case confirmation email
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleLookup} className="space-y-4">
                      <div>
                        <Label htmlFor="referenceId">Reference ID</Label>
                        <Input
                          id="referenceId"
                          type="text"
                          placeholder="e.g., CT-2024-ABC123"
                          value={referenceId}
                          onChange={(e) => setReferenceId(e.target.value.toUpperCase())}
                          className="mt-1 font-mono"
                          disabled={isLoading}
                        />
                        <p className="text-sm text-slate-500 mt-2">
                          Your reference ID was sent to your email when you submitted your fraud report
                        </p>
                      </div>

                      {error && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Looking up case...
                          </>
                        ) : (
                          <>
                            <Search className="h-4 w-4 mr-2" />
                            Track Case
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Case Results */}
                {caseData && (
                  <div className="mt-8 space-y-6">
                    {/* Current Status Card */}
                    <Card className="border-2 border-blue-200">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Case Status</CardTitle>
                          <Badge className={`${statusConfig[caseData.status].color} border flex items-center gap-1 px-3 py-1`}>
                            {statusConfig[caseData.status].icon}
                            {statusConfig[caseData.status].label}
                          </Badge>
                        </div>
                        <CardDescription>
                          Reference ID: <span className="font-mono font-semibold">{caseData.reference_id}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Alert>
                          <AlertDescription>
                            {statusConfig[caseData.status].description}
                          </AlertDescription>
                        </Alert>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Fraud Type</p>
                            <p className="font-semibold">{caseData.fraud_type}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Amount Lost</p>
                            <p className="font-semibold">{caseData.amount_lost} {caseData.currency}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Incident Date</p>
                            <p className="font-semibold">{caseData.date_of_incident}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Case Submitted</p>
                            <p className="font-semibold">{formatDate(caseData.created_at)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Next Steps Card */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-blue-600" />
                          What Happens Next
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {getNextSteps(caseData.status).map((step, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="mt-1 h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                                {index + 1}
                              </div>
                              <p className="text-slate-700">{step}</p>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Case Timeline */}
                    {timeline.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-blue-600" />
                            Case Timeline
                          </CardTitle>
                          <CardDescription>
                            Track the progress of your investigation
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {timeline.map((update, index) => (
                              <div key={index} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                  <div className="h-3 w-3 rounded-full bg-blue-600"></div>
                                  {index < timeline.length - 1 && (
                                    <div className="w-0.5 h-full bg-slate-200 mt-2"></div>
                                  )}
                                </div>
                                <div className="flex-1 pb-6">
                                  <p className="font-semibold text-slate-900">{update.event_description}</p>
                                  <p className="text-sm text-slate-500 mt-1">
                                    {formatDate(update.update_time)}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Contact Support */}
                    <Card className="bg-blue-50 border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Need Help?</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-slate-700">
                          If you have questions about your case or need to provide additional information:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button variant="outline" asChild className="flex-1">
                            <Link href={`mailto:support@cipherstracers.com?subject=Case%20${caseData.reference_id}%20Inquiry`}>
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Email Support
                            </Link>
                          </Button>
                          <Button variant="outline" asChild className="flex-1">
                            <Link href="/contact">
                              <FileText className="h-4 w-4 mr-2" />
                              Contact Form
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Info Section */}
          <section className="bg-slate-100 py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">How long does investigation take?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">
                        Most cases are reviewed within 24-48 hours. Full investigations typically take 5-10 business days depending on complexity.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Will I get email updates?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">
                        Yes! We'll email you when your case status changes and send regular updates on investigation progress.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Can I add more evidence?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">
                        Absolutely. Email support@cipherstracers.com with your reference ID and any additional evidence or information.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">What if I lost my reference ID?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">
                        Check your email (including spam) for your confirmation message. If you still can't find it, contact support with your name and email.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}