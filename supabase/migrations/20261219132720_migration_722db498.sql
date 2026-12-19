BEGIN;
DROP POLICY "Authenticated users can manage blog posts" ON blog_posts;
CREATE POLICY "A
...
anage keywords" ON article_keywords;
DROP POLICY "Public can read keywords" ON article_keywords;
COMMIT;