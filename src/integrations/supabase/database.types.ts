 
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          last_login: string | null
          password_hash: string
          role: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          last_login?: string | null
          password_hash: string
          role?: string
          username: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          last_login?: string | null
          password_hash?: string
          role?: string
          username?: string
        }
        Relationships: []
      }
      article_keywords: {
        Row: {
          article_id: string
          created_at: string | null
          current_ranking: number | null
          difficulty_score: number | null
          id: string
          keyword: string
          keyword_type: string
          search_volume: number | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string | null
          current_ranking?: number | null
          difficulty_score?: number | null
          id?: string
          keyword: string
          keyword_type: string
          search_volume?: number | null
        }
        Update: {
          article_id?: string
          created_at?: string | null
          current_ranking?: number | null
          difficulty_score?: number | null
          id?: string
          keyword?: string
          keyword_type?: string
          search_volume?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "article_keywords_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          admin_email: string | null
          admin_id: string | null
          admin_role: string | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_email?: string | null
          admin_id?: string | null
          admin_role?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          admin_email?: string | null
          admin_id?: string | null
          admin_role?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_authors: {
        Row: {
          article_count: number | null
          avatar_url: string | null
          bio: string
          created_at: string | null
          email: string | null
          expertise_areas: string[] | null
          id: string
          is_active: boolean | null
          linkedin_url: string | null
          name: string
          slug: string
          title: string | null
          twitter_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          article_count?: number | null
          avatar_url?: string | null
          bio: string
          created_at?: string | null
          email?: string | null
          expertise_areas?: string[] | null
          id?: string
          is_active?: boolean | null
          linkedin_url?: string | null
          name: string
          slug: string
          title?: string | null
          twitter_url?: string | null
          updated_at?: string | null
        }
        Update: {
          article_count?: number | null
          avatar_url?: string | null
          bio?: string
          created_at?: string | null
          email?: string | null
          expertise_areas?: string[] | null
          id?: string
          is_active?: boolean | null
          linkedin_url?: string | null
          name?: string
          slug?: string
          title?: string | null
          twitter_url?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_comments: {
        Row: {
          author_email: string
          author_name: string
          blog_post_id: string
          comment_text: string
          created_at: string | null
          id: string
          is_approved: boolean | null
          is_spam: boolean | null
          updated_at: string | null
          user_agent: string | null
          user_ip: string | null
        }
        ComputedFields: never
        Insert: {
          author_email: string
          author_name: string
          blog_post_id: string
          comment_text: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_spam?: boolean | null
          updated_at?: string | null
          user_agent?: string | null
          user_ip?: string | null
        }
        Update: {
          author_email?: string
          author_name?: string
          blog_post_id?: string
          comment_text?: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_spam?: boolean | null
          updated_at?: string | null
          user_agent?: string | null
          user_ip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_comments_blog_post_id_fkey"
            columns: ["blog_post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          article_schema: Json | null
          author_id: string | null
          author_name: string | null
          breadcrumb_schema: Json | null
          canonical_url: string | null
          category: string | null
          content: string
          content_cluster_id: string | null
          created_at: string | null
          cta_text: string | null
          cta_url: string | null
          excerpt: string | null
          external_link_count: number | null
          faq_schema: Json | null
          featured_image: string | null
          featured_image_alt: string | null
          id: string
          image_count: number | null
          internal_link_count: number | null
          last_updated: string | null
          long_tail_keywords: string[] | null
          og_description: string | null
          og_image: string | null
          og_title: string | null
          primary_keyword: string | null
          publish_date: string | null
          read_time: number | null
          related_article_ids: string[] | null
          search_intent: string | null
          secondary_keywords: string[] | null
          semantic_keywords: string[] | null
          seo_description: string | null
          seo_keywords: string | null
          seo_title: string | null
          slug: string
          status: string
          table_of_contents: Json | null
          tags: string[] | null
          title: string
          twitter_card: string | null
          twitter_description: string | null
          twitter_image: string | null
          twitter_title: string | null
          updated_at: string | null
          view_count: number | null
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          article_schema?: Json | null
          author_id?: string | null
          author_name?: string | null
          breadcrumb_schema?: Json | null
          canonical_url?: string | null
          category?: string | null
          content: string
          content_cluster_id?: string | null
          created_at?: string | null
          cta_text?: string | null
          cta_url?: string | null
          excerpt?: string | null
          external_link_count?: number | null
          faq_schema?: Json | null
          featured_image?: string | null
          featured_image_alt?: string | null
          id?: string
          image_count?: number | null
          internal_link_count?: number | null
          last_updated?: string | null
          long_tail_keywords?: string[] | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          primary_keyword?: string | null
          publish_date?: string | null
          read_time?: number | null
          related_article_ids?: string[] | null
          search_intent?: string | null
          secondary_keywords?: string[] | null
          semantic_keywords?: string[] | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          table_of_contents?: Json | null
          tags?: string[] | null
          title: string
          twitter_card?: string | null
          twitter_description?: string | null
          twitter_image?: string | null
          twitter_title?: string | null
          updated_at?: string | null
          view_count?: number | null
          word_count?: number | null
        }
        Update: {
          article_schema?: Json | null
          author_id?: string | null
          author_name?: string | null
          breadcrumb_schema?: Json | null
          canonical_url?: string | null
          category?: string | null
          content?: string
          content_cluster_id?: string | null
          created_at?: string | null
          cta_text?: string | null
          cta_url?: string | null
          excerpt?: string | null
          external_link_count?: number | null
          faq_schema?: Json | null
          featured_image?: string | null
          featured_image_alt?: string | null
          id?: string
          image_count?: number | null
          internal_link_count?: number | null
          last_updated?: string | null
          long_tail_keywords?: string[] | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          primary_keyword?: string | null
          publish_date?: string | null
          read_time?: number | null
          related_article_ids?: string[] | null
          search_intent?: string | null
          secondary_keywords?: string[] | null
          semantic_keywords?: string[] | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          table_of_contents?: Json | null
          tags?: string[] | null
          title?: string
          twitter_card?: string | null
          twitter_description?: string | null
          twitter_image?: string | null
          twitter_title?: string | null
          updated_at?: string | null
          view_count?: number | null
          word_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_blog_posts_author"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "blog_authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_blog_posts_cluster"
            columns: ["content_cluster_id"]
            isOneToOne: false
            referencedRelation: "content_clusters"
            referencedColumns: ["id"]
          },
        ]
      }
      case_status_updates: {
        Row: {
          created_at: string | null
          fraud_report_id: string
          id: string
          is_visible_to_client: boolean | null
          new_status: string
          previous_status: string | null
          reference_id: string
          update_note: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fraud_report_id: string
          id?: string
          is_visible_to_client?: boolean | null
          new_status: string
          previous_status?: string | null
          reference_id: string
          update_note?: string | null
          updated_by?: string | null
        }
        Update: {
          created_at?: string | null
          fraud_report_id?: string
          id?: string
          is_visible_to_client?: boolean | null
          new_status?: string
          previous_status?: string | null
          reference_id?: string
          update_note?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_status_updates_fraud_report_id_fkey"
            columns: ["fraud_report_id"]
            isOneToOne: false
            referencedRelation: "fraud_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      client_testimonials: {
        Row: {
          client_label: string
          country: string | null
          created_at: string
          id: string
          is_published: boolean
          quote: string
          scam_type: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          client_label: string
          country?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          quote: string
          scam_type?: string | null
          sort_order?: number
        }
        Update: {
          client_label?: string
          country?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          quote?: string
          scam_type?: string | null
          sort_order?: number
        }
        Relationships: []
      }
      client_videos: {
        Row: {
          country: string | null
          country_code: string | null
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          scam_type: string | null
          sort_order: number
          title: string
          vimeo_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          scam_type?: string | null
          sort_order?: number
          title: string
          vimeo_id: string
        }
        Update: {
          country?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          scam_type?: string | null
          sort_order?: number
          title?: string
          vimeo_id?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          company: string | null
          created_at: string | null
          email: string
          email_sent: boolean | null
          id: string
          ip_address: string | null
          message: string
          name: string
          phone: string | null
          status: string
          subject: string
          updated_at: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string | null
          email: string
          email_sent?: boolean | null
          id?: string
          ip_address?: string | null
          message: string
          name: string
          phone?: string | null
          status?: string
          subject: string
          updated_at?: string | null
          user_agent?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          email?: string
          email_sent?: boolean | null
          id?: string
          ip_address?: string | null
          message?: string
          name?: string
          phone?: string | null
          status?: string
          subject?: string
          updated_at?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      content_clusters: {
        Row: {
          article_count: number | null
          color_code: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          icon_name: string | null
          id: string
          is_active: boolean | null
          name: string
          pillar_article_id: string | null
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          article_count?: number | null
          color_code?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          pillar_article_id?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          article_count?: number | null
          color_code?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          pillar_article_id?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      content_ratings: {
        Row: {
          comment: string | null
          content_slug: string
          content_type: string
          created_at: string
          id: string
          rating: number
          updated_at: string
          voter_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          content_slug: string
          content_type: string
          created_at?: string
          id?: string
          rating: number
          updated_at?: string
          voter_id: string
        }
        Update: {
          comment?: string | null
          content_slug?: string
          content_type?: string
          created_at?: string
          id?: string
          rating?: number
          updated_at?: string
          voter_id?: string
        }
        Relationships: []
      }
      countries_helped: {
        Row: {
          country: string
          country_code: string
          created_at: string
          focus: string | null
          id: string
          is_published: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          country: string
          country_code: string
          created_at?: string
          focus?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
        }
        Update: {
          country?: string
          country_code?: string
          created_at?: string
          focus?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      email_logs: {
        Row: {
          body: string
          created_at: string | null
          email_type: string
          error_message: string | null
          id: string
          recipient_email: string
          record_id: string
          record_type: string
          reference_id: string | null
          sent_at: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          email_type: string
          error_message?: string | null
          id?: string
          recipient_email: string
          record_id: string
          record_type: string
          reference_id?: string | null
          sent_at?: string | null
          status?: string
          subject: string
        }
        Update: {
          body?: string
          created_at?: string | null
          email_type?: string
          error_message?: string | null
          id?: string
          recipient_email?: string
          record_id?: string
          record_type?: string
          reference_id?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
        }
        Relationships: []
      }
      faq_items: {
        Row: {
          answer: string
          article_id: string
          created_at: string | null
          display_order: number | null
          id: string
          question: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          article_id: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          question: string
        }
        Update: {
          answer?: string
          article_id?: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "faq_items_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer: string
          category: string
          created_at: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          question: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          answer: string
          category: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          question: string
          updated_at?: string | null
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          question?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      fraud_reports: {
        Row: {
          amount_lost: string
          country: string
          created_at: string | null
          crypto_address: string | null
          currency: string
          date_of_incident: string
          description: string
          email: string
          email_sent: boolean | null
          evidence_files: string | null
          exchange_notified: boolean | null
          fraud_type: string
          full_name: string
          id: string
          ip_address: string | null
          phone: string
          police_report_filed: boolean | null
          police_report_number: string | null
          reference_id: string
          scammer_contact: string | null
          status: string
          transaction_hash: string | null
          updated_at: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          amount_lost: string
          country: string
          created_at?: string | null
          crypto_address?: string | null
          currency: string
          date_of_incident: string
          description: string
          email: string
          email_sent?: boolean | null
          evidence_files?: string | null
          exchange_notified?: boolean | null
          fraud_type: string
          full_name: string
          id?: string
          ip_address?: string | null
          phone: string
          police_report_filed?: boolean | null
          police_report_number?: string | null
          reference_id: string
          scammer_contact?: string | null
          status?: string
          transaction_hash?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Update: {
          amount_lost?: string
          country?: string
          created_at?: string | null
          crypto_address?: string | null
          currency?: string
          date_of_incident?: string
          description?: string
          email?: string
          email_sent?: boolean | null
          evidence_files?: string | null
          exchange_notified?: boolean | null
          fraud_type?: string
          full_name?: string
          id?: string
          ip_address?: string | null
          phone?: string
          police_report_filed?: boolean | null
          police_report_number?: string | null
          reference_id?: string
          scammer_contact?: string | null
          status?: string
          transaction_hash?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      internal_links: {
        Row: {
          anchor_text: string
          created_at: string | null
          id: string
          link_context: string | null
          source_article_id: string
          target_article_id: string
        }
        ComputedFields: never
        Insert: {
          anchor_text: string
          created_at?: string | null
          id?: string
          link_context?: string | null
          source_article_id: string
          target_article_id: string
        }
        Update: {
          anchor_text?: string
          created_at?: string | null
          id?: string
          link_context?: string | null
          source_article_id?: string
          target_article_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "internal_links_source_article_id_fkey"
            columns: ["source_article_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internal_links_target_article_id_fkey"
            columns: ["target_article_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      media_library: {
        Row: {
          alt_text: string | null
          created_at: string | null
          file_name: string
          file_size: number | null
          file_type: string
          file_url: string
          id: string
          uploaded_by: string | null
          usage_context: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string | null
          file_name: string
          file_size?: number | null
          file_type: string
          file_url: string
          id?: string
          uploaded_by?: string | null
          usage_context?: string | null
        }
        Update: {
          alt_text?: string | null
          created_at?: string | null
          file_name?: string
          file_size?: number | null
          file_type?: string
          file_url?: string
          id?: string
          uploaded_by?: string | null
          usage_context?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_library_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      news_sources: {
        Row: {
          created_at: string
          id: string
          is_published: boolean
          kind: string
          outlet: string
          sort_order: number
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_published?: boolean
          kind?: string
          outlet: string
          sort_order?: number
          title: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          is_published?: boolean
          kind?: string
          outlet?: string
          sort_order?: number
          title?: string
          url?: string
        }
        Relationships: []
      }
      page_seo: {
        Row: {
          canonical_url: string | null
          id: string
          og_image: string | null
          page_slug: string
          seo_description: string
          seo_keywords: string | null
          seo_title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          id?: string
          og_image?: string | null
          page_slug: string
          seo_description: string
          seo_keywords?: string | null
          seo_title: string
          updated_at?: string | null
        }
        Update: {
          canonical_url?: string | null
          id?: string
          og_image?: string | null
          page_slug?: string
          seo_description?: string
          seo_keywords?: string | null
          seo_title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      scam_alerts: {
        Row: {
          category: string | null
          created_at: string
          id: string
          is_published: boolean
          published_at: string
          severity: string
          source_name: string | null
          source_url: string | null
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string
          severity?: string
          source_name?: string | null
          source_url?: string | null
          summary: string
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string
          severity?: string
          source_name?: string | null
          source_url?: string | null
          summary?: string
          title?: string
        }
        Relationships: []
      }
      scam_type_submissions: {
        Row: {
          created_at: string
          description: string
          id: string
          ip_address: string | null
          is_published: boolean
          scam_name: string
          status: string
          submitter_email: string | null
          warning_signs: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          ip_address?: string | null
          is_published?: boolean
          scam_name: string
          status?: string
          submitter_email?: string | null
          warning_signs?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          ip_address?: string | null
          is_published?: boolean
          scam_name?: string
          status?: string
          submitter_email?: string | null
          warning_signs?: string | null
        }
        Relationships: []
      }
      server_error_logs: {
        Row: {
          context: Json | null
          created_at: string
          digest: string | null
          id: string
          message: string
          method: string | null
          path: string | null
          source: string
          stack: string | null
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          digest?: string | null
          id?: string
          message: string
          method?: string | null
          path?: string | null
          source: string
          stack?: string | null
        }
        Update: {
          context?: Json | null
          created_at?: string
          digest?: string | null
          id?: string
          message?: string
          method?: string | null
          path?: string | null
          source?: string
          stack?: string | null
        }
        Relationships: []
      }
      website_content: {
        Row: {
          content_text: string
          created_at: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          page_name: string
          section_key: string
          section_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content_text: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          page_name: string
          section_key: string
          section_type: string
          updated_at?: string | null
        }
        Update: {
          content_text?: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          page_name?: string
          section_key?: string
          section_type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_case_status: { Args: { case_reference_id: string }; Returns: Json }
      get_case_timeline: {
        Args: { case_reference_id: string }
        Returns: {
          event_description: string
          event_type: string
          status: string
          update_time: string
        }[]
      }
      get_current_admin_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_rating_summary: {
        Args: { p_slug: string; p_type: string }
        Returns: Json
      }
      get_related_articles: {
        Args: { p_article_id: string; p_limit?: number }
        Returns: {
          excerpt: string
          featured_image: string
          id: string
          publish_date: string
          slug: string
          title: string
        }[]
      }
      is_admin: { Args: { check_uid: string }; Returns: boolean }
      is_super_admin: { Args: { check_user_id: string }; Returns: boolean }
      log_admin_action: {
        Args: {
          p_action: string
          p_details?: Json
          p_entity_id?: string
          p_entity_type: string
        }
        Returns: undefined
      }
      log_server_error: {
        Args: {
          p_context?: Json
          p_digest?: string
          p_message: string
          p_method?: string
          p_path?: string
          p_source: string
          p_stack?: string
        }
        Returns: undefined
      }
      submit_rating: {
        Args: {
          p_comment?: string
          p_rating: number
          p_slug: string
          p_type: string
          p_voter: string
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
