import { supabase } from "@/integrations/supabase/client";

export interface EmailTemplate {
  subject: string;
  body: string;
}

export class EmailFollowupService {
  private readonly web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
  private readonly supportEmail = "support@cipherstracers.com";

  /**
   * Get email template for specific follow-up type
   */
  getEmailTemplate(
    type: "24h_followup" | "status_update" | "weekly_reminder" | "case_resolved" | "case_closed",
    data: {
      name: string;
      referenceId?: string;
      status?: string;
      fraudType?: string;
      amountLost?: string;
      currency?: string;
    }
  ): EmailTemplate {
    const templates: Record<string, EmailTemplate> = {
      "24h_followup": {
        subject: `Case Update: ${data.referenceId} - 24-Hour Review`,
        body: `Dear ${data.name},

Thank you for reporting your fraud case to Cipher Trace.

Case Reference ID: ${data.referenceId}

We wanted to update you on the status of your case:

✅ Your case has been received and logged in our system
✅ Our blockchain forensics team has been assigned to review your evidence
✅ Initial analysis is currently underway

What happens next:
• Our team will analyze the blockchain transactions you provided
• We'll verify the scammer's wallet addresses and trace fund movements
• You'll receive another update within 3-5 business days

Important: Please check your email regularly (including spam folder) for updates.

If you have additional evidence or information, reply to this email with your reference ID: ${data.referenceId}

Best regards,
Cipher Trace Fraud Investigation Team
support@cipherstracers.com
+1 (214) 689-9293

Track your case: https://cipherstracers.com/track-case`
      },

      "status_update": {
        subject: `Case Update: ${data.referenceId} - Status Changed to ${data.status}`,
        body: `Dear ${data.name},

Your fraud case status has been updated.

Case Reference ID: ${data.referenceId}
New Status: ${data.status}
Fraud Type: ${data.fraudType}
Amount: ${data.amountLost} ${data.currency}

${this.getStatusUpdateMessage(data.status || "")}

You can track your case anytime at: https://cipherstracers.com/track-case

If you have questions, please contact us at support@cipherstracers.com or call +1 (214) 689-9293.

Best regards,
Cipher Trace Fraud Investigation Team`
      },

      "weekly_reminder": {
        subject: `Weekly Update: ${data.referenceId} - Your Case is Still Active`,
        body: `Dear ${data.name},

This is your weekly update for case ${data.referenceId}.

Current Status: ${data.status}

Your fraud case remains active in our investigation queue. Our blockchain forensics team continues to:

• Monitor the blockchain for fund movements
• Coordinate with law enforcement agencies
• Work with cryptocurrency exchanges for freezing/recovery efforts
• Analyze transaction patterns and laundering techniques

Average Resolution Time:
• Simple cases: 5-10 business days
• Complex cases: 2-4 weeks
• International cases: 3-6 weeks

We appreciate your patience. Blockchain investigations require thorough analysis to ensure accurate results and maximum recovery potential.

Track your case: https://cipherstracers.com/track-case

Best regards,
Cipher Trace Team
support@cipherstracers.com`
      },

      "case_resolved": {
        subject: `Case Resolved: ${data.referenceId} - Investigation Complete`,
        body: `Dear ${data.name},

Great news! Your fraud case investigation has been completed.

Case Reference ID: ${data.referenceId}

Our blockchain forensics team has finished analyzing your case and prepared a detailed investigation report.

What's included in your report:
✅ Complete blockchain transaction trace
✅ Identified wallet addresses and exchanges
✅ Fund movement analysis and laundering patterns
✅ Evidence package for law enforcement
✅ Recovery recommendations and next steps

The full investigation report has been sent to your email: ${data.name}

Next Steps:
1. Review the investigation report carefully
2. Share the evidence package with local law enforcement
3. Contact exchanges identified in the report for fund freezing
4. Follow our recovery recommendations

If you need assistance understanding the report or have questions, please contact us at support@cipherstracers.com.

Thank you for trusting Cipher Trace with your case.

Best regards,
Cipher Trace Fraud Investigation Team
support@cipherstracers.com`
      },

      "case_closed": {
        subject: `Case Closed: ${data.referenceId}`,
        body: `Dear ${data.name},

Your fraud case has been officially closed.

Case Reference ID: ${data.referenceId}

This case has been marked as closed in our system. All investigation findings and reports have been sent to your email.

If you have new evidence or information:
• Submit a new fraud report at: https://cipherstracers.com/report-scam
• Reference your previous case ID: ${data.referenceId}
• Our team will review and reopen if warranted

Need assistance?
Email: support@cipherstracers.com
Phone: +1 (214) 689-9293

Thank you for using Cipher Trace.

Best regards,
Cipher Trace Team`
      }
    };

    return templates[type] || templates["24h_followup"];
  }

  private getStatusUpdateMessage(status: string): string {
    const messages: Record<string, string> = {
      "reviewing": `Our team is actively reviewing the evidence and blockchain transactions you provided. We're analyzing transaction patterns and identifying the movement of your funds.`,
      "investigating": `Your case has moved to active investigation. Our blockchain forensics experts are conducting detailed analysis, tracing fund movements across multiple exchanges and wallets.`,
      "resolved": `Excellent news! Our investigation is complete. We've prepared a comprehensive report with all findings, evidence, and recovery recommendations. Please check your email for the detailed report.`,
      "closed": `This case has been finalized and closed. All investigation materials have been provided to you. If you have new information, please submit a new fraud report.`
    };

    return messages[status] || "Your case status has been updated. Our team continues working on your investigation.";
  }

  /**
   * Send follow-up email via Web3Forms
   */
  async sendEmail(
    recipientEmail: string,
    subject: string,
    body: string,
    referenceId?: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: this.web3formsKey,
          subject: subject,
          from_name: "Cipher Trace Support",
          email: this.supportEmail,
          message: body,
          to_email: recipientEmail,
        }),
      });

      if (!response.ok) {
        throw new Error(`Email API returned ${response.status}`);
      }

      return { success: true };
    } catch (error) {
      console.error("Email send error:", error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown error" 
      };
    }
  }

  /**
   * Log email to database
   */
  async logEmail(
    recordType: "contact" | "fraud_report",
    recordId: string,
    emailType: "confirmation" | "24h_followup" | "status_update" | "weekly_reminder" | "case_resolved" | "case_closed",
    recipientEmail: string,
    subject: string,
    body: string,
    referenceId?: string,
    status: "pending" | "sent" | "failed" = "pending",
    errorMessage?: string
  ): Promise<void> {
    try {
      await supabase.from("email_logs").insert({
        record_type: recordType,
        record_id: recordId,
        reference_id: referenceId,
        email_type: emailType,
        recipient_email: recipientEmail,
        subject: subject,
        body: body,
        status: status,
        sent_at: status === "sent" ? new Date().toISOString() : null,
        error_message: errorMessage
      });
    } catch (error) {
      console.error("Failed to log email:", error);
    }
  }

  /**
   * Send 24-hour follow-up for fraud reports
   */
  async send24HourFollowup(fraudReportId: string): Promise<void> {
    try {
      // Get fraud report details
      const { data: report, error } = await supabase
        .from("fraud_reports")
        .select("*")
        .eq("id", fraudReportId)
        .single();

      if (error || !report) {
        console.error("Failed to fetch fraud report:", error);
        return;
      }

      // Check if 24h followup already sent
      const { data: existingLog } = await supabase
        .from("email_logs")
        .select("id")
        .eq("record_id", fraudReportId)
        .eq("email_type", "24h_followup")
        .single();

      if (existingLog) {
        console.log("24h followup already sent for", report.reference_id);
        return;
      }

      // Generate email
      const template = this.getEmailTemplate("24h_followup", {
        name: report.full_name,
        referenceId: report.reference_id,
        fraudType: report.fraud_type,
        amountLost: report.amount_lost,
        currency: report.currency
      });

      // Log email as pending
      await this.logEmail(
        "fraud_report",
        fraudReportId,
        "24h_followup",
        report.email,
        template.subject,
        template.body,
        report.reference_id,
        "pending"
      );

      // Send email
      const result = await this.sendEmail(
        report.email,
        template.subject,
        template.body,
        report.reference_id
      );

      // Update email log status
      await supabase
        .from("email_logs")
        .update({
          status: result.success ? "sent" : "failed",
          sent_at: result.success ? new Date().toISOString() : null,
          error_message: result.error
        })
        .eq("record_id", fraudReportId)
        .eq("email_type", "24h_followup");

    } catch (error) {
      console.error("Error sending 24h followup:", error);
    }
  }

  /**
   * Send status update email when fraud report status changes
   */
  async sendStatusUpdateEmail(fraudReportId: string, newStatus: string): Promise<void> {
    try {
      const { data: report, error } = await supabase
        .from("fraud_reports")
        .select("*")
        .eq("id", fraudReportId)
        .single();

      if (error || !report) {
        console.error("Failed to fetch fraud report:", error);
        return;
      }

      const template = this.getEmailTemplate("status_update", {
        name: report.full_name,
        referenceId: report.reference_id,
        status: newStatus,
        fraudType: report.fraud_type,
        amountLost: report.amount_lost,
        currency: report.currency
      });

      await this.logEmail(
        "fraud_report",
        fraudReportId,
        "status_update",
        report.email,
        template.subject,
        template.body,
        report.reference_id,
        "pending"
      );

      const result = await this.sendEmail(
        report.email,
        template.subject,
        template.body,
        report.reference_id
      );

      await supabase
        .from("email_logs")
        .update({
          status: result.success ? "sent" : "failed",
          sent_at: result.success ? new Date().toISOString() : null,
          error_message: result.error
        })
        .eq("record_id", fraudReportId)
        .eq("email_type", "status_update");

    } catch (error) {
      console.error("Error sending status update email:", error);
    }
  }
}

export const emailFollowupService = new EmailFollowupService();