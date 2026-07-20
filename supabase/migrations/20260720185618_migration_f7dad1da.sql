-- ==========================================
-- PHASE 1: ENHANCE BLOG_POSTS TABLE
-- ==========================================

-- Add comprehensive SEO fields to existing blog_posts table
ALTER TABLE blog_posts
  ADD COLUMN IF NOT EXISTS primary_keyword TEXT,
  ADD COLUMN IF NOT EXISTS secondary_keywords TEXT[], -- Array of 8-20 keywords
  ADD COLUMN IF NOT EXISTS semantic_keywords TEXT[], -- Related semantic terms
  ADD COLUMN IF NOT EXISTS long_tail_keywords TEXT[], -- Long-tail variations
  ADD COLUMN IF NOT EXISTS search_intent TEXT CHECK (search_intent IN ('informational', 'navigational', 'transactional', 'commercial')),
  ADD COLUMN IF NOT EXISTS canonical_url TEXT,
  ADD COLUMN IF NOT EXISTS og_title TEXT,
  ADD COLUMN IF NOT EXISTS og_description TEXT,
  ADD COLUMN IF NOT EXISTS og_image TEXT,
  ADD COLUMN IF NOT EXISTS twitter_card TEXT DEFAULT 'summary_large_image',
  ADD COLUMN IF NOT EXISTS twitter_title TEXT,
  ADD COLUMN IF NOT EXISTS twitter_description TEXT,
  ADD COLUMN IF NOT EXISTS twitter_image TEXT,
  ADD COLUMN IF NOT EXISTS featured_image_alt TEXT,
  ADD COLUMN IF NOT EXISTS excerpt TEXT, -- Summary/key takeaways
  ADD COLUMN IF NOT EXISTS read_time INTEGER, -- Estimated read time in minutes
  ADD COLUMN IF NOT EXISTS last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS content_cluster_id UUID, -- Link to content cluster
  ADD COLUMN IF NOT EXISTS author_id UUID, -- Link to author
  ADD COLUMN IF NOT EXISTS related_article_ids UUID[], -- Array of related article IDs
  ADD COLUMN IF NOT EXISTS table_of_contents JSONB, -- Auto-generated TOC
  ADD COLUMN IF NOT EXISTS faq_schema JSONB, -- FAQ schema markup
  ADD COLUMN IF NOT EXISTS article_schema JSONB, -- Article schema markup
  ADD COLUMN IF NOT EXISTS breadcrumb_schema JSONB, -- Breadcrumb schema
  ADD COLUMN IF NOT EXISTS word_count INTEGER,
  ADD COLUMN IF NOT EXISTS internal_link_count INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS external_link_count INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS image_count INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS cta_text TEXT,
  ADD COLUMN IF NOT EXISTS cta_url TEXT;

-- Create index on primary keyword for fast lookups
CREATE INDEX IF NOT EXISTS idx_blog_posts_primary_keyword ON blog_posts(primary_keyword);
CREATE INDEX IF NOT EXISTS idx_blog_posts_cluster ON blog_posts(content_cluster_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON blog_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_publish_date ON blog_posts(publish_date DESC);

-- ==========================================
-- PHASE 2: CREATE CONTENT CLUSTERS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS content_clusters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE, -- e.g., "Cryptocurrency Recovery"
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  pillar_article_id UUID, -- Main pillar article for this cluster
  color_code TEXT DEFAULT '#3B82F6', -- Visual identifier
  icon_name TEXT, -- Lucide icon name
  display_order INTEGER DEFAULT 0,
  article_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add foreign key from blog_posts to content_clusters
ALTER TABLE blog_posts
  ADD CONSTRAINT fk_blog_posts_cluster
  FOREIGN KEY (content_cluster_id)
  REFERENCES content_clusters(id)
  ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_content_clusters_slug ON content_clusters(slug);

-- ==========================================
-- PHASE 3: CREATE BLOG AUTHORS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS blog_authors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT, -- e.g., "Senior Blockchain Investigator"
  bio TEXT NOT NULL,
  expertise_areas TEXT[], -- Array of expertise
  avatar_url TEXT,
  email TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  article_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add foreign key from blog_posts to blog_authors
ALTER TABLE blog_posts
  ADD CONSTRAINT fk_blog_posts_author
  FOREIGN KEY (author_id)
  REFERENCES blog_authors(id)
  ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_blog_authors_slug ON blog_authors(slug);

-- ==========================================
-- PHASE 4: CREATE ARTICLE KEYWORDS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS article_keywords (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  keyword TEXT NOT NULL,
  keyword_type TEXT NOT NULL CHECK (keyword_type IN ('primary', 'secondary', 'semantic', 'long_tail')),
  search_volume INTEGER, -- Monthly search volume if available
  difficulty_score INTEGER, -- SEO difficulty 0-100
  current_ranking INTEGER, -- Current Google ranking if tracked
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_article_keywords_article ON article_keywords(article_id);
CREATE INDEX IF NOT EXISTS idx_article_keywords_keyword ON article_keywords(keyword);
CREATE INDEX IF NOT EXISTS idx_article_keywords_type ON article_keywords(keyword_type);

-- ==========================================
-- PHASE 5: CREATE INTERNAL LINKS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS internal_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_article_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  target_article_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  anchor_text TEXT NOT NULL,
  link_context TEXT, -- Surrounding text for context
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(source_article_id, target_article_id, anchor_text)
);

CREATE INDEX IF NOT EXISTS idx_internal_links_source ON internal_links(source_article_id);
CREATE INDEX IF NOT EXISTS idx_internal_links_target ON internal_links(target_article_id);

-- ==========================================
-- PHASE 6: CREATE FAQ ITEMS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS faq_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faq_items_article ON faq_items(article_id);

-- ==========================================
-- PHASE 7: UPDATE RLS POLICIES
-- ==========================================

-- Content Clusters RLS
ALTER TABLE content_clusters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active clusters"
  ON content_clusters FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage clusters"
  ON content_clusters FOR ALL
  TO public
  USING (auth.uid() IS NOT NULL);

-- Blog Authors RLS
ALTER TABLE blog_authors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active authors"
  ON blog_authors FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage authors"
  ON blog_authors FOR ALL
  TO public
  USING (auth.uid() IS NOT NULL);

-- Article Keywords RLS
ALTER TABLE article_keywords ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read keywords"
  ON article_keywords FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage keywords"
  ON article_keywords FOR ALL
  TO public
  USING (auth.uid() IS NOT NULL);

-- Internal Links RLS
ALTER TABLE internal_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read links"
  ON internal_links FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage links"
  ON internal_links FOR ALL
  TO public
  USING (auth.uid() IS NOT NULL);

-- FAQ Items RLS
ALTER TABLE faq_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read FAQ items"
  ON faq_items FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage FAQ items"
  ON faq_items FOR ALL
  TO public
  USING (auth.uid() IS NOT NULL);

-- ==========================================
-- PHASE 8: CREATE HELPER FUNCTIONS
-- ==========================================

-- Function to get related articles by cluster
CREATE OR REPLACE FUNCTION get_related_articles(p_article_id UUID, p_limit INTEGER DEFAULT 5)
RETURNS TABLE (
  id UUID,
  title TEXT,
  slug TEXT,
  excerpt TEXT,
  featured_image TEXT,
  publish_date TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    bp.id,
    bp.title,
    bp.slug,
    bp.excerpt,
    bp.featured_image,
    bp.publish_date
  FROM blog_posts bp
  WHERE bp.content_cluster_id = (
    SELECT content_cluster_id FROM blog_posts WHERE id = p_article_id
  )
  AND bp.id != p_article_id
  AND bp.status = 'published'
  ORDER BY bp.view_count DESC, bp.publish_date DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update article counts
CREATE OR REPLACE FUNCTION update_cluster_article_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
    UPDATE content_clusters
    SET article_count = (
      SELECT COUNT(*) FROM blog_posts 
      WHERE content_cluster_id = NEW.content_cluster_id 
      AND status = 'published'
    )
    WHERE id = NEW.content_cluster_id;
  END IF;
  
  IF TG_OP = 'DELETE' THEN
    UPDATE content_clusters
    SET article_count = (
      SELECT COUNT(*) FROM blog_posts 
      WHERE content_cluster_id = OLD.content_cluster_id 
      AND status = 'published'
    )
    WHERE id = OLD.content_cluster_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update cluster article counts
DROP TRIGGER IF EXISTS trigger_update_cluster_count ON blog_posts;
CREATE TRIGGER trigger_update_cluster_count
  AFTER INSERT OR UPDATE OR DELETE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_cluster_article_count();

-- Function to update author article counts
CREATE OR REPLACE FUNCTION update_author_article_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
    UPDATE blog_authors
    SET article_count = (
      SELECT COUNT(*) FROM blog_posts 
      WHERE author_id = NEW.author_id 
      AND status = 'published'
    )
    WHERE id = NEW.author_id;
  END IF;
  
  IF TG_OP = 'DELETE' THEN
    UPDATE blog_authors
    SET article_count = (
      SELECT COUNT(*) FROM blog_posts 
      WHERE author_id = OLD.author_id 
      AND status = 'published'
    )
    WHERE id = OLD.author_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update author article counts
DROP TRIGGER IF EXISTS trigger_update_author_count ON blog_posts;
CREATE TRIGGER trigger_update_author_count
  AFTER INSERT OR UPDATE OR DELETE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_author_article_count();