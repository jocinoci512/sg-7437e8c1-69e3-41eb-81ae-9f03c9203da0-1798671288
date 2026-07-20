-- Create comments table for blog post interactions
CREATE TABLE IF NOT EXISTS blog_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  author_name VARCHAR(100) NOT NULL,
  author_email VARCHAR(255) NOT NULL,
  comment_text TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  is_spam BOOLEAN DEFAULT false,
  user_ip VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_blog_comments_post_id ON blog_comments(blog_post_id);
CREATE INDEX IF NOT EXISTS idx_blog_comments_approved ON blog_comments(is_approved) WHERE is_approved = true;
CREATE INDEX IF NOT EXISTS idx_blog_comments_created ON blog_comments(created_at DESC);

-- Enable RLS
ALTER TABLE blog_comments ENABLE ROW LEVEL SECURITY;

-- Public can read approved comments
CREATE POLICY "public_read_approved_comments" ON blog_comments
  FOR SELECT
  USING (is_approved = true AND is_spam = false);

-- Anyone can insert comments (they need approval)
CREATE POLICY "public_insert_comments" ON blog_comments
  FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can approve/moderate comments (for admin panel)
CREATE POLICY "auth_moderate_comments" ON blog_comments
  FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_blog_comments_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_blog_comments_updated_at
  BEFORE UPDATE ON blog_comments
  FOR EACH ROW
  EXECUTE FUNCTION update_blog_comments_updated_at();

-- Insert some sample approved comments for testing
INSERT INTO blog_comments (blog_post_id, author_name, author_email, comment_text, is_approved, created_at) 
SELECT 
  id,
  'Sarah Mitchell',
  'sarah.m@example.com',
  'This article was incredibly helpful! I was able to recover my stolen Bitcoin using the blockchain forensics techniques described here. Thank you for the detailed guide.',
  true,
  NOW() - INTERVAL '2 days'
FROM blog_posts 
WHERE slug = 'how-to-recover-stolen-crypto-complete-guide' 
LIMIT 1;

INSERT INTO blog_comments (blog_post_id, author_name, author_email, comment_text, is_approved, created_at) 
SELECT 
  id,
  'Michael Chen',
  'mchen@example.com',
  'As a crypto investor, this information about wallet security is invaluable. I immediately implemented the 2FA and hardware wallet recommendations.',
  true,
  NOW() - INTERVAL '1 day'
FROM blog_posts 
WHERE slug = 'hardware-wallet-security-best-practices-guide' 
LIMIT 1;

INSERT INTO blog_comments (blog_post_id, author_name, author_email, comment_text, is_approved, created_at) 
SELECT 
  id,
  'Jennifer Rodriguez',
  'j.rodriguez@example.com',
  'I fell victim to a crypto scam last month. This guide helped me understand the recovery process and gave me hope. Currently working with law enforcement using these steps.',
  true,
  NOW() - INTERVAL '3 hours'
FROM blog_posts 
WHERE slug = 'how-to-recover-money-from-crypto-scam-guide' 
LIMIT 1;

INSERT INTO blog_comments (blog_post_id, author_name, author_email, comment_text, is_approved, created_at) 
SELECT 
  id,
  'David Thompson',
  'dthompson@crypto-trader.com',
  'Excellent breakdown of blockchain forensics. As a crypto trader, understanding these tracking mechanisms gives me confidence in the security of regulated exchanges.',
  true,
  NOW() - INTERVAL '5 hours'
FROM blog_posts 
WHERE slug = 'can-cryptocurrency-be-traced-blockchain-forensics' 
LIMIT 1;