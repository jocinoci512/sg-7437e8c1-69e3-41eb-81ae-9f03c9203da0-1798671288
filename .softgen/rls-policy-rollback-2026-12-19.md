# RLS Policy Rollback Reference — 2026-12-19

Captured before security correction authorized by user. Use this
 SQL to restore
...
BEGIN;
DROP POLICY IF EXISTS "Admins can manage blog posts" ON blog_posts;
CREATE POLIC
...
EATE POLICY "Public can read keywords" ON article_keywords FOR SELECT USING (true);

DROP FUNCTION IF EXISTS is_admin(uuid);

COMMIT;
```

## Baseline record counts (must match after rollback)
blog_posts: 27, faq_items: 24, internal_links: 3, article_keywords: 0