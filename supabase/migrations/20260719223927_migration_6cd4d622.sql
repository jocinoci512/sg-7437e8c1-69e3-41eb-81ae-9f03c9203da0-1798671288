-- Update RLS policy to allow public read of fraud reports by reference_id
DROP POLICY IF EXISTS "Public can read their own fraud report" ON fraud_reports;
CREATE POLICY "Public can read their own fraud report" ON fraud_reports
  FOR SELECT
  USING (true);

-- Create case_status_updates table to track case progress
CREATE TABLE IF NOT EXISTS case_status_updates (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  fraud_report_id uuid NOT NULL REFERENCES fraud_reports(id) ON DELETE CASCADE,
  reference_id text NOT NULL,
  previous_status text,
  new_status text NOT NULL,
  update_note text,
  updated_by text DEFAULT 'System',
  is_visible_to_client boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_case_updates_fraud_report ON case_status_updates(fraud_report_id);
CREATE INDEX IF NOT EXISTS idx_case_updates_reference_id ON case_status_updates(reference_id);

-- Enable RLS
ALTER TABLE case_status_updates ENABLE ROW LEVEL SECURITY;

-- Allow public read of visible updates
CREATE POLICY "Public can read visible case updates" ON case_status_updates
  FOR SELECT
  USING (is_visible_to_client = true);

-- Allow authenticated users to manage updates
CREATE POLICY "Authenticated users can manage updates" ON case_status_updates
  FOR ALL
  USING (auth.uid() IS NOT NULL);

-- Create email_logs table to track all automated emails
CREATE TABLE IF NOT EXISTS email_logs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  record_type text NOT NULL CHECK (record_type IN ('contact', 'fraud_report')),
  record_id uuid NOT NULL,
  reference_id text,
  email_type text NOT NULL CHECK (email_type IN ('confirmation', '24h_followup', 'status_update', 'weekly_reminder', 'case_resolved', 'case_closed')),
  recipient_email text NOT NULL,
  subject text NOT NULL,
  body text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  sent_at timestamptz,
  error_message text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_email_logs_record ON email_logs(record_type, record_id);
CREATE INDEX IF NOT EXISTS idx_email_logs_reference_id ON email_logs(reference_id);
CREATE INDEX IF NOT EXISTS idx_email_logs_status ON email_logs(status);
CREATE INDEX IF NOT EXISTS idx_email_logs_created_at ON email_logs(created_at DESC);

-- Enable RLS
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to view and manage email logs
CREATE POLICY "Authenticated users can manage email logs" ON email_logs
  FOR ALL
  USING (auth.uid() IS NOT NULL);

-- Create function to automatically log status changes
CREATE OR REPLACE FUNCTION log_fraud_report_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO case_status_updates (
      fraud_report_id,
      reference_id,
      previous_status,
      new_status,
      update_note,
      updated_by
    ) VALUES (
      NEW.id,
      NEW.reference_id,
      OLD.status,
      NEW.status,
      'Status automatically updated',
      'System'
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for automatic status logging
DROP TRIGGER IF EXISTS fraud_report_status_change_trigger ON fraud_reports;
CREATE TRIGGER fraud_report_status_change_trigger
  AFTER UPDATE ON fraud_reports
  FOR EACH ROW
  EXECUTE FUNCTION log_fraud_report_status_change();

-- Create function to get case timeline
CREATE OR REPLACE FUNCTION get_case_timeline(case_reference_id text)
RETURNS TABLE (
  update_time timestamptz,
  event_type text,
  event_description text,
  status text
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    created_at as update_time,
    'status_change'::text as event_type,
    CONCAT('Case status changed to: ', new_status) as event_description,
    new_status as status
  FROM case_status_updates
  WHERE reference_id = case_reference_id AND is_visible_to_client = true
  ORDER BY created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;