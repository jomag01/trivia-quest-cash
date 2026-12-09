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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      activation_requests: {
        Row: {
          admin_response: string | null
          created_at: string | null
          id: string
          request_message: string | null
          responded_at: string | null
          responded_by: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          created_at?: string | null
          id?: string
          request_message?: string | null
          responded_at?: string | null
          responded_by?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_response?: string | null
          created_at?: string | null
          id?: string
          request_message?: string | null
          responded_at?: string | null
          responded_by?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ad_ab_tests: {
        Row: {
          confidence_level: number | null
          control_creative_id: string | null
          created_at: string | null
          end_date: string | null
          id: string
          metrics: Json | null
          sponsored_product_id: string | null
          start_date: string | null
          statistical_significance: boolean | null
          status: string | null
          test_name: string
          winner_creative_id: string | null
        }
        ComputedFields: never
        Insert: {
          confidence_level?: number | null
          control_creative_id?: string | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          metrics?: Json | null
          sponsored_product_id?: string | null
          start_date?: string | null
          statistical_significance?: boolean | null
          status?: string | null
          test_name: string
          winner_creative_id?: string | null
        }
        Update: {
          confidence_level?: number | null
          control_creative_id?: string | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          metrics?: Json | null
          sponsored_product_id?: string | null
          start_date?: string | null
          statistical_significance?: boolean | null
          status?: string | null
          test_name?: string
          winner_creative_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_ab_tests_control_creative_id_fkey"
            columns: ["control_creative_id"]
            isOneToOne: false
            referencedRelation: "ai_ad_creatives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_ab_tests_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_ab_tests_winner_creative_id_fkey"
            columns: ["winner_creative_id"]
            isOneToOne: false
            referencedRelation: "ai_ad_creatives"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_auction_logs: {
        Row: {
          auction_metadata: Json | null
          auction_timestamp: string | null
          id: string
          latency_ms: number | null
          participating_ads: number | null
          placement_key: string
          runner_up_ad_id: string | null
          runner_up_score: number | null
          user_id: string | null
          visitor_id: string | null
          winning_ad_id: string | null
          winning_score: number | null
        }
        ComputedFields: never
        Insert: {
          auction_metadata?: Json | null
          auction_timestamp?: string | null
          id?: string
          latency_ms?: number | null
          participating_ads?: number | null
          placement_key: string
          runner_up_ad_id?: string | null
          runner_up_score?: number | null
          user_id?: string | null
          visitor_id?: string | null
          winning_ad_id?: string | null
          winning_score?: number | null
        }
        Update: {
          auction_metadata?: Json | null
          auction_timestamp?: string | null
          id?: string
          latency_ms?: number | null
          participating_ads?: number | null
          placement_key?: string
          runner_up_ad_id?: string | null
          runner_up_score?: number | null
          user_id?: string | null
          visitor_id?: string | null
          winning_ad_id?: string | null
          winning_score?: number | null
        }
        Relationships: []
      }
      ad_daily_analytics: {
        Row: {
          analytics_date: string
          clicks: number | null
          conversions: number | null
          cpa: number | null
          cpc: number | null
          created_at: string | null
          ctr: number | null
          cvr: number | null
          id: string
          impressions: number | null
          placement_key: string | null
          product_id: string | null
          revenue: number | null
          roas: number | null
          seller_id: string | null
          spend: number | null
          sponsored_product_id: string | null
        }
        ComputedFields: never
        Insert: {
          analytics_date: string
          clicks?: number | null
          conversions?: number | null
          cpa?: number | null
          cpc?: number | null
          created_at?: string | null
          ctr?: number | null
          cvr?: number | null
          id?: string
          impressions?: number | null
          placement_key?: string | null
          product_id?: string | null
          revenue?: number | null
          roas?: number | null
          seller_id?: string | null
          spend?: number | null
          sponsored_product_id?: string | null
        }
        Update: {
          analytics_date?: string
          clicks?: number | null
          conversions?: number | null
          cpa?: number | null
          cpc?: number | null
          created_at?: string | null
          ctr?: number | null
          cvr?: number | null
          id?: string
          impressions?: number | null
          placement_key?: string | null
          product_id?: string | null
          revenue?: number | null
          roas?: number | null
          seller_id?: string | null
          spend?: number | null
          sponsored_product_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_daily_analytics_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_fraud_detection: {
        Row: {
          detected_at: string | null
          evidence: Json | null
          fraud_score: number
          fraud_type: string
          id: string
          ip_address: string | null
          is_blocked: boolean | null
          review_action: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          detected_at?: string | null
          evidence?: Json | null
          fraud_score: number
          fraud_type: string
          id?: string
          ip_address?: string | null
          is_blocked?: boolean | null
          review_action?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          detected_at?: string | null
          evidence?: Json | null
          fraud_score?: number
          fraud_type?: string
          id?: string
          ip_address?: string | null
          is_blocked?: boolean | null
          review_action?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      ad_impression_caps: {
        Row: {
          cap_reached: boolean | null
          created_at: string | null
          id: string
          impressions_today: number | null
          last_impression_at: string | null
          sponsored_product_id: string | null
          updated_at: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cap_reached?: boolean | null
          created_at?: string | null
          id?: string
          impressions_today?: number | null
          last_impression_at?: string | null
          sponsored_product_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          cap_reached?: boolean | null
          created_at?: string | null
          id?: string
          impressions_today?: number | null
          last_impression_at?: string | null
          sponsored_product_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_impression_caps_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_impression_details: {
        Row: {
          actual_cost: number | null
          auction_id: string | null
          bid_amount: number | null
          conversion_value: number | null
          created_at: string | null
          creative_id: string | null
          device_type: string | null
          id: string
          is_clicked: boolean | null
          is_converted: boolean | null
          placement_key: string | null
          retargeting_boost: number | null
          retargeting_segment: string | null
          session_id: string | null
          sponsored_product_id: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          auction_id?: string | null
          bid_amount?: number | null
          conversion_value?: number | null
          created_at?: string | null
          creative_id?: string | null
          device_type?: string | null
          id?: string
          is_clicked?: boolean | null
          is_converted?: boolean | null
          placement_key?: string | null
          retargeting_boost?: number | null
          retargeting_segment?: string | null
          session_id?: string | null
          sponsored_product_id?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          actual_cost?: number | null
          auction_id?: string | null
          bid_amount?: number | null
          conversion_value?: number | null
          created_at?: string | null
          creative_id?: string | null
          device_type?: string | null
          id?: string
          is_clicked?: boolean | null
          is_converted?: boolean | null
          placement_key?: string | null
          retargeting_boost?: number | null
          retargeting_segment?: string | null
          session_id?: string | null
          sponsored_product_id?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_impression_details_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "ad_auction_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_impression_details_creative_id_fkey"
            columns: ["creative_id"]
            isOneToOne: false
            referencedRelation: "ai_ad_creatives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_impression_details_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_impressions: {
        Row: {
          ad_id: string
          clicked: boolean | null
          converted: boolean | null
          created_at: string | null
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_id: string
          clicked?: boolean | null
          converted?: boolean | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          ad_id?: string
          clicked?: boolean | null
          converted?: boolean | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_impressions_ad_id_fkey"
            columns: ["ad_id"]
            isOneToOne: false
            referencedRelation: "user_ads"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_interest_categories: {
        Row: {
          category_name: string
          created_at: string | null
          display_order: number | null
          id: string
          interests: string[]
          is_active: boolean | null
        }
        ComputedFields: never
        Insert: {
          category_name: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          interests?: string[]
          is_active?: boolean | null
        }
        Update: {
          category_name?: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          interests?: string[]
          is_active?: boolean | null
        }
        Relationships: []
      }
      ad_platform_metrics: {
        Row: {
          active_advertisers: number | null
          avg_quality_score: number | null
          created_at: string | null
          fraud_blocked_count: number | null
          fraud_blocked_value: number | null
          id: string
          metrics_date: string
          system_health: Json | null
          top_advertisers: Json | null
          top_performing_ads: Json | null
          total_ad_revenue: number | null
          total_clicks: number | null
          total_conversions: number | null
          total_impressions: number | null
        }
        ComputedFields: never
        Insert: {
          active_advertisers?: number | null
          avg_quality_score?: number | null
          created_at?: string | null
          fraud_blocked_count?: number | null
          fraud_blocked_value?: number | null
          id?: string
          metrics_date: string
          system_health?: Json | null
          top_advertisers?: Json | null
          top_performing_ads?: Json | null
          total_ad_revenue?: number | null
          total_clicks?: number | null
          total_conversions?: number | null
          total_impressions?: number | null
        }
        Update: {
          active_advertisers?: number | null
          avg_quality_score?: number | null
          created_at?: string | null
          fraud_blocked_count?: number | null
          fraud_blocked_value?: number | null
          id?: string
          metrics_date?: string
          system_health?: Json | null
          top_advertisers?: Json | null
          top_performing_ads?: Json | null
          total_ad_revenue?: number | null
          total_clicks?: number | null
          total_conversions?: number | null
          total_impressions?: number | null
        }
        Relationships: []
      }
      ad_pricing_tiers: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          duration_days: number
          id: string
          impressions_included: number
          is_active: boolean | null
          price_diamonds: number
          priority_level: number | null
          tier_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_days?: number
          id?: string
          impressions_included: number
          is_active?: boolean | null
          price_diamonds: number
          priority_level?: number | null
          tier_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_days?: number
          id?: string
          impressions_included?: number
          is_active?: boolean | null
          price_diamonds?: number
          priority_level?: number | null
          tier_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      ad_revenue_distributions: {
        Row: {
          ad_id: string
          admin_profit: number
          created_at: string | null
          id: string
          leadership_distributed: number
          processed_at: string | null
          seller_id: string
          stairstep_distributed: number
          total_revenue: number
          unilevel_distributed: number
        }
        ComputedFields: never
        Insert: {
          ad_id: string
          admin_profit: number
          created_at?: string | null
          id?: string
          leadership_distributed?: number
          processed_at?: string | null
          seller_id: string
          stairstep_distributed?: number
          total_revenue: number
          unilevel_distributed?: number
        }
        Update: {
          ad_id?: string
          admin_profit?: number
          created_at?: string | null
          id?: string
          leadership_distributed?: number
          processed_at?: string | null
          seller_id?: string
          stairstep_distributed?: number
          total_revenue?: number
          unilevel_distributed?: number
        }
        Relationships: []
      }
      ad_revenue_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          setting_key: string
          setting_value: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key: string
          setting_value: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      ad_spend_requests: {
        Row: {
          ad_description: string | null
          ad_title: string
          admin_notes: string | null
          ai_credits_paid: number | null
          approved_at: string | null
          approved_by: string | null
          budget_type: string
          created_at: string | null
          custom_daily_budget: number | null
          custom_duration_days: number | null
          id: string
          image_url: string | null
          link_type: string | null
          link_url: string | null
          payment_method: string
          payment_proof_url: string | null
          payment_reference: string | null
          placement_id: string | null
          pricing_tier_id: string | null
          rejected_at: string | null
          seller_id: string
          status: string | null
          target_age_max: number | null
          target_age_min: number | null
          target_gender: string | null
          target_interests: string[] | null
          target_locations: string[] | null
          total_budget: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ad_description?: string | null
          ad_title: string
          admin_notes?: string | null
          ai_credits_paid?: number | null
          approved_at?: string | null
          approved_by?: string | null
          budget_type?: string
          created_at?: string | null
          custom_daily_budget?: number | null
          custom_duration_days?: number | null
          id?: string
          image_url?: string | null
          link_type?: string | null
          link_url?: string | null
          payment_method: string
          payment_proof_url?: string | null
          payment_reference?: string | null
          placement_id?: string | null
          pricing_tier_id?: string | null
          rejected_at?: string | null
          seller_id: string
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          total_budget: number
          updated_at?: string | null
        }
        Update: {
          ad_description?: string | null
          ad_title?: string
          admin_notes?: string | null
          ai_credits_paid?: number | null
          approved_at?: string | null
          approved_by?: string | null
          budget_type?: string
          created_at?: string | null
          custom_daily_budget?: number | null
          custom_duration_days?: number | null
          id?: string
          image_url?: string | null
          link_type?: string | null
          link_url?: string | null
          payment_method?: string
          payment_proof_url?: string | null
          payment_reference?: string | null
          placement_id?: string | null
          pricing_tier_id?: string | null
          rejected_at?: string | null
          seller_id?: string
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          total_budget?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_spend_requests_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "ad_pricing_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_target_locations: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          location_name: string
          location_type: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          location_name: string
          location_type: string
          parent_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          location_name?: string
          location_type?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_target_locations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "ad_target_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      ads: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          image_url: string
          is_active: boolean | null
          link_url: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url: string
          is_active?: boolean | null
          link_url?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url?: string
          is_active?: boolean | null
          link_url?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      advanced_ad_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          setting_key: string
          setting_type: string | null
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          setting_key: string
          setting_type?: string | null
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          setting_key?: string
          setting_type?: string | null
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      affiliate_attributions: {
        Row: {
          affiliate_id: string
          attributed_at: string | null
          attribution_type: string | null
          campaign_id: string | null
          commission: number | null
          created_at: string | null
          id: string
          medium: string | null
          metadata: Json | null
          order_id: string | null
          referrer_id: string | null
          revenue: number | null
          source: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          attributed_at?: string | null
          attribution_type?: string | null
          campaign_id?: string | null
          commission?: number | null
          created_at?: string | null
          id?: string
          medium?: string | null
          metadata?: Json | null
          order_id?: string | null
          referrer_id?: string | null
          revenue?: number | null
          source?: string | null
          user_id?: string | null
        }
        Update: {
          affiliate_id?: string
          attributed_at?: string | null
          attribution_type?: string | null
          campaign_id?: string | null
          commission?: number | null
          created_at?: string | null
          id?: string
          medium?: string | null
          metadata?: Json | null
          order_id?: string | null
          referrer_id?: string | null
          revenue?: number | null
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      affiliate_current_rank: {
        Row: {
          admin_activated: boolean | null
          admin_activated_at: string | null
          admin_activated_by: string | null
          created_at: string
          current_step: number
          is_fixed: boolean | null
          last_qualified_at: string | null
          qualification_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_activated?: boolean | null
          admin_activated_at?: string | null
          admin_activated_by?: string | null
          created_at?: string
          current_step?: number
          is_fixed?: boolean | null
          last_qualified_at?: string | null
          qualification_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_activated?: boolean | null
          admin_activated_at?: string | null
          admin_activated_by?: string | null
          created_at?: string
          current_step?: number
          is_fixed?: boolean | null
          last_qualified_at?: string | null
          qualification_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      affiliate_monthly_sales: {
        Row: {
          created_at: string
          id: string
          personal_sales: number
          sales_month: string
          team_sales: number
          total_sales: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          personal_sales?: number
          sales_month: string
          team_sales?: number
          total_sales?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          personal_sales?: number
          sales_month?: string
          team_sales?: number
          total_sales?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      affiliate_rank_history: {
        Row: {
          created_at: string
          id: string
          is_fixed: boolean | null
          qualification_count: number
          qualified_month: string
          reverted_at: string | null
          sales_volume: number
          step_number: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_fixed?: boolean | null
          qualification_count?: number
          qualified_month: string
          reverted_at?: string | null
          sales_volume?: number
          step_number: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_fixed?: boolean | null
          qualification_count?: number
          qualified_month?: string
          reverted_at?: string | null
          sales_volume?: number
          step_number?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_ad_creatives: {
        Row: {
          ab_test_group: string | null
          auto_paused: boolean | null
          click_rate: number | null
          clicks: number | null
          conversion_rate: number | null
          conversions: number | null
          created_at: string | null
          creative_type: string | null
          cta_text: string | null
          description: string | null
          headline: string
          id: string
          impressions: number | null
          is_active: boolean | null
          is_control: boolean | null
          last_refreshed_at: string | null
          pause_reason: string | null
          performance_score: number | null
          primary_image_url: string | null
          product_id: string | null
          secondary_images: string[] | null
          seller_id: string
          sponsored_product_id: string | null
          updated_at: string | null
          variation_key: string | null
        }
        ComputedFields: never
        Insert: {
          ab_test_group?: string | null
          auto_paused?: boolean | null
          click_rate?: number | null
          clicks?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          created_at?: string | null
          creative_type?: string | null
          cta_text?: string | null
          description?: string | null
          headline: string
          id?: string
          impressions?: number | null
          is_active?: boolean | null
          is_control?: boolean | null
          last_refreshed_at?: string | null
          pause_reason?: string | null
          performance_score?: number | null
          primary_image_url?: string | null
          product_id?: string | null
          secondary_images?: string[] | null
          seller_id: string
          sponsored_product_id?: string | null
          updated_at?: string | null
          variation_key?: string | null
        }
        Update: {
          ab_test_group?: string | null
          auto_paused?: boolean | null
          click_rate?: number | null
          clicks?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          created_at?: string | null
          creative_type?: string | null
          cta_text?: string | null
          description?: string | null
          headline?: string
          id?: string
          impressions?: number | null
          is_active?: boolean | null
          is_control?: boolean | null
          last_refreshed_at?: string | null
          pause_reason?: string | null
          performance_score?: number | null
          primary_image_url?: string | null
          product_id?: string | null
          secondary_images?: string[] | null
          seller_id?: string
          sponsored_product_id?: string | null
          updated_at?: string | null
          variation_key?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_ad_creatives_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_credit_purchases: {
        Row: {
          admin_earnings: number | null
          amount: number
          created_at: string
          credits_received: number
          id: string
          leadership_commission: number | null
          payment_method: string
          referrer_id: string | null
          stairstep_commission: number | null
          status: string | null
          unilevel_commission: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_earnings?: number | null
          amount: number
          created_at?: string
          credits_received: number
          id?: string
          leadership_commission?: number | null
          payment_method?: string
          referrer_id?: string | null
          stairstep_commission?: number | null
          status?: string | null
          unilevel_commission?: number | null
          user_id: string
        }
        Update: {
          admin_earnings?: number | null
          amount?: number
          created_at?: string
          credits_received?: number
          id?: string
          leadership_commission?: number | null
          payment_method?: string
          referrer_id?: string | null
          stairstep_commission?: number | null
          status?: string | null
          unilevel_commission?: number | null
          user_id?: string
        }
        Relationships: []
      }
      ai_credit_topups: {
        Row: {
          admin_notes: string | null
          admin_profit: number | null
          ai_cost_deduction: number | null
          amount: number
          approved_at: string | null
          approved_by: string | null
          created_at: string
          credits_purchased: number
          id: string
          leadership_commission: number | null
          payment_method: string
          payment_reference: string | null
          referrer_id: string | null
          stairstep_commission: number | null
          status: string
          subscription_id: string | null
          unilevel_commission: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          admin_profit?: number | null
          ai_cost_deduction?: number | null
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          credits_purchased: number
          id?: string
          leadership_commission?: number | null
          payment_method: string
          payment_reference?: string | null
          referrer_id?: string | null
          stairstep_commission?: number | null
          status?: string
          subscription_id?: string | null
          unilevel_commission?: number | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          admin_profit?: number | null
          ai_cost_deduction?: number | null
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          credits_purchased?: number
          id?: string
          leadership_commission?: number | null
          payment_method?: string
          payment_reference?: string | null
          referrer_id?: string | null
          stairstep_commission?: number | null
          status?: string
          subscription_id?: string | null
          unilevel_commission?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_credit_topups_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "ai_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_generations: {
        Row: {
          created_at: string
          credits_used: number | null
          generation_type: string
          id: string
          prompt: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_used?: number | null
          generation_type: string
          id?: string
          prompt?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          credits_used?: number | null
          generation_type?: string
          id?: string
          prompt?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_monthly_restrictions: {
        Row: {
          created_at: string
          description: string | null
          feature_key: string
          feature_name: string
          hidden_for_biannual: boolean | null
          hidden_for_monthly: boolean | null
          hidden_for_yearly: boolean | null
          id: string
          is_hidden: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          feature_key: string
          feature_name: string
          hidden_for_biannual?: boolean | null
          hidden_for_monthly?: boolean | null
          hidden_for_yearly?: boolean | null
          id?: string
          is_hidden?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          feature_key?: string
          feature_name?: string
          hidden_for_biannual?: boolean | null
          hidden_for_monthly?: boolean | null
          hidden_for_yearly?: boolean | null
          id?: string
          is_hidden?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      ai_provider_pricing: {
        Row: {
          audio_cost_per_minute: number | null
          created_at: string | null
          id: string
          image_cost: number | null
          input_cost_per_1k: number | null
          model_name: string
          notes: string | null
          output_cost_per_1k: number | null
          provider_name: string
          updated_at: string | null
          video_cost_per_second: number | null
        }
        ComputedFields: never
        Insert: {
          audio_cost_per_minute?: number | null
          created_at?: string | null
          id?: string
          image_cost?: number | null
          input_cost_per_1k?: number | null
          model_name: string
          notes?: string | null
          output_cost_per_1k?: number | null
          provider_name: string
          updated_at?: string | null
          video_cost_per_second?: number | null
        }
        Update: {
          audio_cost_per_minute?: number | null
          created_at?: string | null
          id?: string
          image_cost?: number | null
          input_cost_per_1k?: number | null
          model_name?: string
          notes?: string | null
          output_cost_per_1k?: number | null
          provider_name?: string
          updated_at?: string | null
          video_cost_per_second?: number | null
        }
        Relationships: []
      }
      ai_request_queue: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          priority: number | null
          processed_at: string | null
          prompt_hash: string
          request_type: string
          status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          priority?: number | null
          processed_at?: string | null
          prompt_hash: string
          request_type: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          priority?: number | null
          processed_at?: string | null
          prompt_hash?: string
          request_type?: string
          status?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_response_cache: {
        Row: {
          created_at: string
          expires_at: string
          hit_count: number | null
          id: string
          prompt: string
          prompt_hash: string
          response_text: string | null
          response_type: string
          response_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          hit_count?: number | null
          id?: string
          prompt: string
          prompt_hash: string
          response_text?: string | null
          response_type: string
          response_url?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          hit_count?: number | null
          id?: string
          prompt?: string
          prompt_hash?: string
          response_text?: string | null
          response_type?: string
          response_url?: string | null
        }
        Relationships: []
      }
      ai_subscription_history: {
        Row: {
          action: string
          admin_approved_at: string | null
          admin_approved_by: string | null
          amount_paid: number
          binary_volume_added: number | null
          created_at: string
          credits_granted: number
          id: string
          payment_method: string | null
          payment_reference: string | null
          plan_type: string
          subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_approved_at?: string | null
          admin_approved_by?: string | null
          amount_paid: number
          binary_volume_added?: number | null
          created_at?: string
          credits_granted: number
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_type: string
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          admin_approved_at?: string | null
          admin_approved_by?: string | null
          amount_paid?: number
          binary_volume_added?: number | null
          created_at?: string
          credits_granted?: number
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_type?: string
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_subscription_history_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "ai_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_subscriptions: {
        Row: {
          admin_notes: string | null
          amount_paid: number
          binary_volume_added: boolean | null
          created_at: string
          credits_remaining: number
          expires_at: string
          id: string
          payment_method: string | null
          payment_reference: string | null
          plan_type: string
          renewal_count: number
          renewed_at: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount_paid?: number
          binary_volume_added?: boolean | null
          created_at?: string
          credits_remaining?: number
          expires_at: string
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_type: string
          renewal_count?: number
          renewed_at?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount_paid?: number
          binary_volume_added?: boolean | null
          created_at?: string
          credits_remaining?: number
          expires_at?: string
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_type?: string
          renewal_count?: number
          renewed_at?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_video_pricing: {
        Row: {
          created_at: string | null
          credit_cost: number
          duration_label: string
          duration_seconds: number
          id: string
          is_active: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          credit_cost: number
          duration_label: string
          duration_seconds: number
          id?: string
          is_active?: boolean | null
        }
        Update: {
          created_at?: string | null
          credit_cost?: number
          duration_label?: string
          duration_seconds?: number
          id?: string
          is_active?: boolean | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string
          id: string
          key: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      aspn_abuse_flags: {
        Row: {
          action_taken: string | null
          confidence: number | null
          created_at: string | null
          details: Json | null
          detected_at: string | null
          flag_type: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          severity: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          confidence?: number | null
          created_at?: string | null
          details?: Json | null
          detected_at?: string | null
          flag_type: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string | null
          user_id: string
        }
        Update: {
          action_taken?: string | null
          confidence?: number | null
          created_at?: string | null
          details?: Json | null
          detected_at?: string | null
          flag_type?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string | null
          user_id?: string
        }
        Relationships: []
      }
      aspn_cycles: {
        Row: {
          created_at: string | null
          cycle_end: string
          cycle_number: number
          cycle_start: string
          id: string
          pool_id: string | null
          processed_at: string | null
          status: string | null
          total_distributed: number | null
          total_sp_in_cycle: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cycle_end: string
          cycle_number: number
          cycle_start: string
          id?: string
          pool_id?: string | null
          processed_at?: string | null
          status?: string | null
          total_distributed?: number | null
          total_sp_in_cycle?: number | null
        }
        Update: {
          created_at?: string | null
          cycle_end?: string
          cycle_number?: number
          cycle_start?: string
          id?: string
          pool_id?: string | null
          processed_at?: string | null
          status?: string | null
          total_distributed?: number | null
          total_sp_in_cycle?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "aspn_cycles_pool_id_fkey"
            columns: ["pool_id"]
            isOneToOne: false
            referencedRelation: "aspn_pools"
            referencedColumns: ["id"]
          },
        ]
      }
      aspn_earnings: {
        Row: {
          amount: number
          created_at: string | null
          cycle_id: string | null
          id: string
          pool_share_percent: number | null
          sp_used: number
          tier_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          cycle_id?: string | null
          id?: string
          pool_share_percent?: number | null
          sp_used: number
          tier_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          cycle_id?: string | null
          id?: string
          pool_share_percent?: number | null
          sp_used?: number
          tier_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "aspn_earnings_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "aspn_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      aspn_pools: {
        Row: {
          created_at: string | null
          cycle_end: string | null
          cycle_start: string | null
          distributed_amount: number | null
          id: string
          is_active: boolean | null
          pool_name: string
          remaining_amount: number | null
          total_pool_amount: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cycle_end?: string | null
          cycle_start?: string | null
          distributed_amount?: number | null
          id?: string
          is_active?: boolean | null
          pool_name: string
          remaining_amount?: number | null
          total_pool_amount?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          cycle_end?: string | null
          cycle_start?: string | null
          distributed_amount?: number | null
          id?: string
          is_active?: boolean | null
          pool_name?: string
          remaining_amount?: number | null
          total_pool_amount?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      aspn_refund_reversals: {
        Row: {
          created_at: string | null
          earnings_reversed: number | null
          id: string
          original_transaction_id: string | null
          reason: string | null
          source_type: string
          sp_reversed: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          earnings_reversed?: number | null
          id?: string
          original_transaction_id?: string | null
          reason?: string | null
          source_type: string
          sp_reversed: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          earnings_reversed?: number | null
          id?: string
          original_transaction_id?: string | null
          reason?: string | null
          source_type?: string
          sp_reversed?: number
          user_id?: string
        }
        Relationships: []
      }
      aspn_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          setting_key: string
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      aspn_sp_ledger: {
        Row: {
          created_at: string | null
          decay_applied: number | null
          id: string
          level_from_source: number | null
          source_id: string | null
          source_type: string
          source_user_id: string | null
          sp_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          decay_applied?: number | null
          id?: string
          level_from_source?: number | null
          source_id?: string | null
          source_type: string
          source_user_id?: string | null
          sp_amount: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          decay_applied?: number | null
          id?: string
          level_from_source?: number | null
          source_id?: string | null
          source_type?: string
          source_user_id?: string | null
          sp_amount?: number
          user_id?: string
        }
        Relationships: []
      }
      aspn_tiers: {
        Row: {
          admin_profit_percent: number
          aspn_pool_percent: number
          auto_deduct_enabled: boolean | null
          created_at: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          lifetime_cap: number | null
          price_php: number
          sp_rate: number
          tier_key: string
          tier_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_profit_percent?: number
          aspn_pool_percent?: number
          auto_deduct_enabled?: boolean | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          lifetime_cap?: number | null
          price_php?: number
          sp_rate?: number
          tier_key: string
          tier_name: string
          updated_at?: string | null
        }
        Update: {
          admin_profit_percent?: number
          aspn_pool_percent?: number
          auto_deduct_enabled?: boolean | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          lifetime_cap?: number | null
          price_php?: number
          sp_rate?: number
          tier_key?: string
          tier_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      aspn_user_enrollment: {
        Row: {
          auto_deduct_enabled: boolean | null
          enrolled_at: string | null
          graduated_at: string | null
          id: string
          is_graduated: boolean | null
          lifetime_cap_reached: boolean | null
          tier_id: string | null
          total_earnings: number | null
          total_sp_earned: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_deduct_enabled?: boolean | null
          enrolled_at?: string | null
          graduated_at?: string | null
          id?: string
          is_graduated?: boolean | null
          lifetime_cap_reached?: boolean | null
          tier_id?: string | null
          total_earnings?: number | null
          total_sp_earned?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auto_deduct_enabled?: boolean | null
          enrolled_at?: string | null
          graduated_at?: string | null
          id?: string
          is_graduated?: boolean | null
          lifetime_cap_reached?: boolean | null
          tier_id?: string | null
          total_earnings?: number | null
          total_sp_earned?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "aspn_user_enrollment_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "aspn_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_auto_bids: {
        Row: {
          auction_id: string
          bidder_id: string
          created_at: string | null
          id: string
          increment_amount: number | null
          is_active: boolean | null
          max_amount: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          bidder_id: string
          created_at?: string | null
          id?: string
          increment_amount?: number | null
          is_active?: boolean | null
          max_amount: number
          updated_at?: string | null
        }
        Update: {
          auction_id?: string
          bidder_id?: string
          created_at?: string | null
          id?: string
          increment_amount?: number | null
          is_active?: boolean | null
          max_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auction_auto_bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_auto_bids_bidder_id_fkey"
            columns: ["bidder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_bids: {
        Row: {
          amount: number
          auction_id: string
          bid_hash: string | null
          bidder_id: string
          created_at: string | null
          id: string
          ip_address: string | null
          is_auto_bid: boolean | null
          max_auto_bid: number | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          auction_id: string
          bid_hash?: string | null
          bidder_id: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          is_auto_bid?: boolean | null
          max_auto_bid?: number | null
        }
        Update: {
          amount?: number
          auction_id?: string
          bid_hash?: string | null
          bidder_id?: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          is_auto_bid?: boolean | null
          max_auto_bid?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auction_bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_bids_bidder_id_fkey"
            columns: ["bidder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_blockchain_log: {
        Row: {
          action_type: string
          auction_id: string | null
          bid_id: string | null
          data_hash: string
          id: string
          previous_hash: string | null
          timestamp: string | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          auction_id?: string | null
          bid_id?: string | null
          data_hash: string
          id?: string
          previous_hash?: string | null
          timestamp?: string | null
          verified?: boolean | null
        }
        Update: {
          action_type?: string
          auction_id?: string | null
          bid_id?: string | null
          data_hash?: string
          id?: string
          previous_hash?: string | null
          timestamp?: string | null
          verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "auction_blockchain_log_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_blockchain_log_bid_id_fkey"
            columns: ["bid_id"]
            isOneToOne: false
            referencedRelation: "auction_bids"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_categories: {
        Row: {
          color: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      auction_commissions: {
        Row: {
          auction_id: string
          created_at: string
          escrow_id: string | null
          id: string
          leadership_pool: number | null
          platform_fee: number
          processed_at: string | null
          referrer_commission: number | null
          referrer_id: string | null
          seller_id: string
          stairstep_pool: number | null
          status: string
          unilevel_pool: number | null
          updated_at: string
          winning_bid_amount: number
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          created_at?: string
          escrow_id?: string | null
          id?: string
          leadership_pool?: number | null
          platform_fee?: number
          processed_at?: string | null
          referrer_commission?: number | null
          referrer_id?: string | null
          seller_id: string
          stairstep_pool?: number | null
          status?: string
          unilevel_pool?: number | null
          updated_at?: string
          winning_bid_amount: number
        }
        Update: {
          auction_id?: string
          created_at?: string
          escrow_id?: string | null
          id?: string
          leadership_pool?: number | null
          platform_fee?: number
          processed_at?: string | null
          referrer_commission?: number | null
          referrer_id?: string | null
          seller_id?: string
          stairstep_pool?: number | null
          status?: string
          unilevel_pool?: number | null
          updated_at?: string
          winning_bid_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "auction_commissions_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_commissions_escrow_id_fkey"
            columns: ["escrow_id"]
            isOneToOne: false
            referencedRelation: "auction_escrow"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_escrow: {
        Row: {
          admin_notes: string | null
          amount: number
          auction_id: string
          buyer_id: string
          courier: string | null
          created_at: string | null
          delivered_at: string | null
          dispute_at: string | null
          dispute_reason: string | null
          id: string
          paid_at: string | null
          payment_method: string | null
          payment_proof_url: string | null
          payment_reference: string | null
          platform_fee: number | null
          released_at: string | null
          seller_id: string
          shipped_at: string | null
          shipping_fee: number | null
          status: string | null
          total_amount: number
          tracking_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          auction_id: string
          buyer_id: string
          courier?: string | null
          created_at?: string | null
          delivered_at?: string | null
          dispute_at?: string | null
          dispute_reason?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          platform_fee?: number | null
          released_at?: string | null
          seller_id: string
          shipped_at?: string | null
          shipping_fee?: number | null
          status?: string | null
          total_amount: number
          tracking_number?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          auction_id?: string
          buyer_id?: string
          courier?: string | null
          created_at?: string | null
          delivered_at?: string | null
          dispute_at?: string | null
          dispute_reason?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          platform_fee?: number | null
          released_at?: string | null
          seller_id?: string
          shipped_at?: string | null
          shipping_fee?: number | null
          status?: string | null
          total_amount?: number
          tracking_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auction_escrow_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_escrow_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_escrow_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_feedback: {
        Row: {
          auction_id: string
          comment: string | null
          created_at: string | null
          feedback_type: string | null
          from_user_id: string
          id: string
          rating: number | null
          to_user_id: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          comment?: string | null
          created_at?: string | null
          feedback_type?: string | null
          from_user_id: string
          id?: string
          rating?: number | null
          to_user_id: string
        }
        Update: {
          auction_id?: string
          comment?: string | null
          created_at?: string | null
          feedback_type?: string | null
          from_user_id?: string
          id?: string
          rating?: number | null
          to_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_feedback_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_feedback_from_user_id_fkey"
            columns: ["from_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_feedback_to_user_id_fkey"
            columns: ["to_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_messages: {
        Row: {
          auction_id: string
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          receiver_id: string
          sender_id: string
        }
        Update: {
          auction_id?: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          receiver_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_messages_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_settings: {
        Row: {
          created_at: string | null
          id: string
          setting_key: string
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          setting_key: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          setting_key?: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      auction_watchlist: {
        Row: {
          auction_id: string
          created_at: string | null
          id: string
          notify_ending: boolean | null
          notify_outbid: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          created_at?: string | null
          id?: string
          notify_ending?: boolean | null
          notify_outbid?: boolean | null
          user_id: string
        }
        Update: {
          auction_id?: string
          created_at?: string | null
          id?: string
          notify_ending?: boolean | null
          notify_outbid?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_watchlist_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_watchlist_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      auctions: {
        Row: {
          admin_notes: string | null
          ai_suggested_price: number | null
          anti_snipe_extension_minutes: number | null
          anti_snipe_minutes: number | null
          approved_at: string | null
          approved_by: string | null
          bid_count: number | null
          blockchain_hash: string | null
          buy_now_price: number | null
          category_id: string | null
          commission_tier: string | null
          condition: string | null
          created_at: string | null
          current_bid: number | null
          current_bidder_id: string | null
          description: string | null
          dimensions_cm: string | null
          ends_at: string
          featured: boolean | null
          id: string
          images: string[] | null
          is_promotable: boolean | null
          is_sponsored: boolean | null
          original_end_time: string | null
          promotable_at: string | null
          reserve_price: number | null
          seller_id: string
          shipping_fee: number | null
          shipping_options: Json | null
          sponsored_until: string | null
          starting_bid: number
          starts_at: string | null
          status: string | null
          title: string
          updated_at: string | null
          video_url: string | null
          views: number | null
          watchers: number | null
          weight_kg: number | null
          winner_id: string | null
          winning_bid: number | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          ai_suggested_price?: number | null
          anti_snipe_extension_minutes?: number | null
          anti_snipe_minutes?: number | null
          approved_at?: string | null
          approved_by?: string | null
          bid_count?: number | null
          blockchain_hash?: string | null
          buy_now_price?: number | null
          category_id?: string | null
          commission_tier?: string | null
          condition?: string | null
          created_at?: string | null
          current_bid?: number | null
          current_bidder_id?: string | null
          description?: string | null
          dimensions_cm?: string | null
          ends_at: string
          featured?: boolean | null
          id?: string
          images?: string[] | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          original_end_time?: string | null
          promotable_at?: string | null
          reserve_price?: number | null
          seller_id: string
          shipping_fee?: number | null
          shipping_options?: Json | null
          sponsored_until?: string | null
          starting_bid: number
          starts_at?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
          video_url?: string | null
          views?: number | null
          watchers?: number | null
          weight_kg?: number | null
          winner_id?: string | null
          winning_bid?: number | null
        }
        Update: {
          admin_notes?: string | null
          ai_suggested_price?: number | null
          anti_snipe_extension_minutes?: number | null
          anti_snipe_minutes?: number | null
          approved_at?: string | null
          approved_by?: string | null
          bid_count?: number | null
          blockchain_hash?: string | null
          buy_now_price?: number | null
          category_id?: string | null
          commission_tier?: string | null
          condition?: string | null
          created_at?: string | null
          current_bid?: number | null
          current_bidder_id?: string | null
          description?: string | null
          dimensions_cm?: string | null
          ends_at?: string
          featured?: boolean | null
          id?: string
          images?: string[] | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          original_end_time?: string | null
          promotable_at?: string | null
          reserve_price?: number | null
          seller_id?: string
          shipping_fee?: number | null
          shipping_options?: Json | null
          sponsored_until?: string | null
          starting_bid?: number
          starts_at?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
          video_url?: string | null
          views?: number | null
          watchers?: number | null
          weight_kg?: number | null
          winner_id?: string | null
          winning_bid?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auctions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "auction_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auctions_current_bidder_id_fkey"
            columns: ["current_bidder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auctions_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auctions_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_sends: {
        Row: {
          automation_id: string | null
          id: string
          sent_at: string | null
          status: string | null
          subscriber_id: string | null
        }
        ComputedFields: never
        Insert: {
          automation_id?: string | null
          id?: string
          sent_at?: string | null
          status?: string | null
          subscriber_id?: string | null
        }
        Update: {
          automation_id?: string | null
          id?: string
          sent_at?: string | null
          status?: string | null
          subscriber_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_sends_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "email_automations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_sends_subscriber_id_fkey"
            columns: ["subscriber_id"]
            isOneToOne: false
            referencedRelation: "newsletter_subscribers"
            referencedColumns: ["id"]
          },
        ]
      }
      beesmate_activity_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          setting_key: string
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      beesmate_premium_tiers: {
        Row: {
          ai_enhancement_mode: string
          ai_free_enhancements_per_month: number | null
          can_join_rewards_program: boolean | null
          can_showcase_shop: boolean | null
          created_at: string | null
          daily_likes: number | null
          display_order: number | null
          duration_days: number
          features: Json | null
          id: string
          is_active: boolean | null
          is_graduation_tier: boolean | null
          price_php: number
          tier_key: string
          tier_name: string
          updated_at: string | null
          upgrade_tier_id: string | null
          visibility_multiplier: number
        }
        ComputedFields: never
        Insert: {
          ai_enhancement_mode?: string
          ai_free_enhancements_per_month?: number | null
          can_join_rewards_program?: boolean | null
          can_showcase_shop?: boolean | null
          created_at?: string | null
          daily_likes?: number | null
          display_order?: number | null
          duration_days?: number
          features?: Json | null
          id?: string
          is_active?: boolean | null
          is_graduation_tier?: boolean | null
          price_php?: number
          tier_key: string
          tier_name: string
          updated_at?: string | null
          upgrade_tier_id?: string | null
          visibility_multiplier?: number
        }
        Update: {
          ai_enhancement_mode?: string
          ai_free_enhancements_per_month?: number | null
          can_join_rewards_program?: boolean | null
          can_showcase_shop?: boolean | null
          created_at?: string | null
          daily_likes?: number | null
          display_order?: number | null
          duration_days?: number
          features?: Json | null
          id?: string
          is_active?: boolean | null
          is_graduation_tier?: boolean | null
          price_php?: number
          tier_key?: string
          tier_name?: string
          updated_at?: string | null
          upgrade_tier_id?: string | null
          visibility_multiplier?: number
        }
        Relationships: [
          {
            foreignKeyName: "beesmate_premium_tiers_upgrade_tier_id_fkey"
            columns: ["upgrade_tier_id"]
            isOneToOne: false
            referencedRelation: "beesmate_premium_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      beesmate_profile_images: {
        Row: {
          ai_enhancement_type: string | null
          created_at: string | null
          display_order: number | null
          id: string
          image_url: string
          is_ai_enhanced: boolean | null
          is_primary: boolean | null
          original_image_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_enhancement_type?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url: string
          is_ai_enhanced?: boolean | null
          is_primary?: boolean | null
          original_image_url?: string | null
          user_id: string
        }
        Update: {
          ai_enhancement_type?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url?: string
          is_ai_enhanced?: boolean | null
          is_primary?: boolean | null
          original_image_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      beesmate_referral_stats: {
        Row: {
          active_referrals: number | null
          id: string
          last_updated: string | null
          this_month_earnings: number | null
          total_earnings: number | null
          total_referrals: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_referrals?: number | null
          id?: string
          last_updated?: string | null
          this_month_earnings?: number | null
          total_earnings?: number | null
          total_referrals?: number | null
          user_id: string
        }
        Update: {
          active_referrals?: number | null
          id?: string
          last_updated?: string | null
          this_month_earnings?: number | null
          total_earnings?: number | null
          total_referrals?: number | null
          user_id?: string
        }
        Relationships: []
      }
      beesmate_shop_showcase: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          product_id: string | null
          shop_name: string | null
          shop_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          product_id?: string | null
          shop_name?: string | null
          shop_url?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          product_id?: string | null
          shop_name?: string | null
          shop_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      beesmate_subscription_payments: {
        Row: {
          admin_profit: number
          amount_paid: number
          created_at: string
          id: string
          leadership_pool: number
          payment_method: string | null
          payment_reference: string | null
          plan_type: string
          stairstep_pool: number
          status: string | null
          subscription_id: string | null
          unilevel_pool: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_profit?: number
          amount_paid?: number
          created_at?: string
          id?: string
          leadership_pool?: number
          payment_method?: string | null
          payment_reference?: string | null
          plan_type: string
          stairstep_pool?: number
          status?: string | null
          subscription_id?: string | null
          unilevel_pool?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_profit?: number
          amount_paid?: number
          created_at?: string
          id?: string
          leadership_pool?: number
          payment_method?: string | null
          payment_reference?: string | null
          plan_type?: string
          stairstep_pool?: number
          status?: string | null
          subscription_id?: string | null
          unilevel_pool?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      beesmate_subscriptions: {
        Row: {
          auto_renew: boolean | null
          created_at: string | null
          expires_at: string
          id: string
          payment_method: string | null
          payment_reference: string | null
          started_at: string
          status: string
          tier_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_renew?: boolean | null
          created_at?: string | null
          expires_at: string
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          started_at?: string
          status?: string
          tier_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auto_renew?: boolean | null
          created_at?: string | null
          expires_at?: string
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          started_at?: string
          status?: string
          tier_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "beesmate_subscriptions_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "beesmate_premium_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      beesmate_verifications: {
        Row: {
          created_at: string | null
          id: string
          id_document_url: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selfie_url: string | null
          submitted_at: string
          updated_at: string | null
          user_id: string
          verification_status: string
          verified_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          id_document_url: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          submitted_at?: string
          updated_at?: string | null
          user_id: string
          verification_status?: string
          verified_name?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          id_document_url?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          submitted_at?: string
          updated_at?: string | null
          user_id?: string
          verification_status?: string
          verified_name?: string | null
        }
        Relationships: []
      }
      bid_adjustment_history: {
        Row: {
          adjustment_reason: string | null
          created_at: string | null
          id: string
          new_bid: number
          performance_multiplier: number | null
          previous_bid: number
          roas_at_adjustment: number | null
          rule_id: string | null
          sponsored_product_id: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_reason?: string | null
          created_at?: string | null
          id?: string
          new_bid: number
          performance_multiplier?: number | null
          previous_bid: number
          roas_at_adjustment?: number | null
          rule_id?: string | null
          sponsored_product_id?: string | null
        }
        Update: {
          adjustment_reason?: string | null
          created_at?: string | null
          id?: string
          new_bid?: number
          performance_multiplier?: number | null
          previous_bid?: number
          roas_at_adjustment?: number | null
          rule_id?: string | null
          sponsored_product_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bid_adjustment_history_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "smart_bidding_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bid_adjustment_history_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_categories: {
        Row: {
          color: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_comments: {
        Row: {
          author_email: string | null
          author_name: string | null
          content: string
          created_at: string | null
          id: string
          is_approved: boolean | null
          parent_id: string | null
          post_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          author_name?: string | null
          content: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          parent_id?: string | null
          post_id?: string | null
          user_id?: string | null
        }
        Update: {
          author_email?: string | null
          author_name?: string | null
          content?: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          parent_id?: string | null
          post_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "blog_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_post_tags: {
        Row: {
          id: string
          post_id: string | null
          tag_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          post_id?: string | null
          tag_id?: string | null
        }
        Update: {
          id?: string
          post_id?: string | null
          tag_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_post_tags_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_post_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "blog_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_id: string | null
          author_name: string | null
          category_id: string | null
          content: string
          created_at: string | null
          excerpt: string | null
          featured_image: string | null
          id: string
          is_featured: boolean | null
          like_count: number | null
          meta_description: string | null
          meta_keywords: string[] | null
          meta_title: string | null
          og_image: string | null
          post_type: string | null
          published_at: string | null
          reading_time_minutes: number | null
          slug: string
          status: string | null
          title: string
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          category_id?: string | null
          content: string
          created_at?: string | null
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          is_featured?: boolean | null
          like_count?: number | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          og_image?: string | null
          post_type?: string | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug: string
          status?: string | null
          title: string
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          category_id?: string | null
          content?: string
          created_at?: string | null
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          is_featured?: boolean | null
          like_count?: number | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          og_image?: string | null
          post_type?: string | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "blog_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_tags: {
        Row: {
          created_at: string | null
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      booking_commission_settings: {
        Row: {
          admin_profit_percent: number
          category_name: string
          commission_percent: number
          created_at: string
          id: string
          is_active: boolean
          leadership_percent: number
          stairstep_percent: number
          unilevel_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_profit_percent?: number
          category_name: string
          commission_percent?: number
          created_at?: string
          id?: string
          is_active?: boolean
          leadership_percent?: number
          stairstep_percent?: number
          unilevel_percent?: number
          updated_at?: string
        }
        Update: {
          admin_profit_percent?: number
          category_name?: string
          commission_percent?: number
          created_at?: string
          id?: string
          is_active?: boolean
          leadership_percent?: number
          stairstep_percent?: number
          unilevel_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      campaign_metrics: {
        Row: {
          campaign_id: string
          clicks: number | null
          commission_paid: number | null
          conversions: number | null
          created_at: string | null
          date: string | null
          id: string
          revenue: number | null
          unique_visitors: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          clicks?: number | null
          commission_paid?: number | null
          conversions?: number | null
          created_at?: string | null
          date?: string | null
          id?: string
          revenue?: number | null
          unique_visitors?: number | null
          updated_at?: string | null
        }
        Update: {
          campaign_id?: string
          clicks?: number | null
          commission_paid?: number | null
          conversions?: number | null
          created_at?: string | null
          date?: string | null
          id?: string
          revenue?: number | null
          unique_visitors?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      cart: {
        Row: {
          created_at: string | null
          id: string
          product_id: string
          quantity: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          product_id: string
          quantity?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          product_id?: string
          quantity?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_deposit_requests: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string
          id: string
          payment_method: string
          payment_proof_url: string | null
          payment_reference: string | null
          processed_at: string | null
          processed_by: string | null
          sender_account: string | null
          sender_name: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string
          id?: string
          payment_method: string
          payment_proof_url?: string | null
          payment_reference?: string | null
          processed_at?: string | null
          processed_by?: string | null
          sender_account?: string | null
          sender_name?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string
          id?: string
          payment_method?: string
          payment_proof_url?: string | null
          payment_reference?: string | null
          processed_at?: string | null
          processed_by?: string | null
          sender_account?: string | null
          sender_name?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cash_transactions: {
        Row: {
          amount: number
          balance_after: number
          balance_before: number
          created_at: string
          description: string | null
          id: string
          reference_id: string | null
          reference_type: string | null
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          balance_before: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          reference_type?: string | null
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          balance_before?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          reference_type?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      cash_wallets: {
        Row: {
          balance: number
          created_at: string
          id: string
          locked_until: string | null
          pin_attempts: number | null
          pin_hash: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          locked_until?: string | null
          pin_attempts?: number | null
          pin_hash?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          locked_until?: string | null
          pin_attempts?: number | null
          pin_hash?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_matches: {
        Row: {
          created_at: string | null
          icebreaker_message: string | null
          id: string
          match_reason: string | null
          match_score: number | null
          room_id: string | null
          status: string | null
          updated_at: string | null
          user_a: string
          user_a_action: string | null
          user_b: string
          user_b_action: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          icebreaker_message?: string | null
          id?: string
          match_reason?: string | null
          match_score?: number | null
          room_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_a: string
          user_a_action?: string | null
          user_b: string
          user_b_action?: string | null
        }
        Update: {
          created_at?: string | null
          icebreaker_message?: string | null
          id?: string
          match_reason?: string | null
          match_score?: number | null
          room_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_a?: string
          user_a_action?: string | null
          user_b?: string
          user_b_action?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_matches_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_response_ratings: {
        Row: {
          conversation_id: string
          created_at: string
          feedback: string | null
          id: string
          provider_id: string
          rater_id: string
          rating: number
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          feedback?: string | null
          id?: string
          provider_id: string
          rater_id: string
          rating: number
        }
        Update: {
          conversation_id?: string
          created_at?: string
          feedback?: string | null
          id?: string
          provider_id?: string
          rater_id?: string
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "chat_response_ratings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "provider_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_ai_behavior_logs: {
        Row: {
          action_taken: string | null
          confidence: number | null
          created_at: string | null
          id: string
          message_content: string | null
          room_id: string | null
          signal_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          confidence?: number | null
          created_at?: string | null
          id?: string
          message_content?: string | null
          room_id?: string | null
          signal_type: string
          user_id: string
        }
        Update: {
          action_taken?: string | null
          confidence?: number | null
          created_at?: string | null
          id?: string
          message_content?: string | null
          room_id?: string | null
          signal_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_ai_behavior_logs_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_business_profiles: {
        Row: {
          business_mode_enabled: boolean | null
          company_name: string | null
          created_at: string
          id: string
          industry: string | null
          is_verified: boolean | null
          job_title: string | null
          linkedin_url: string | null
          pitch_template: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          business_mode_enabled?: boolean | null
          company_name?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          is_verified?: boolean | null
          job_title?: string | null
          linkedin_url?: string | null
          pitch_template?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          business_mode_enabled?: boolean | null
          company_name?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          is_verified?: boolean | null
          job_title?: string | null
          linkedin_url?: string | null
          pitch_template?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      chatmate_coach_suggestions: {
        Row: {
          created_at: string
          id: string
          room_id: string | null
          suggestion_text: string
          suggestion_type: string
          user_id: string
          was_used: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          room_id?: string | null
          suggestion_text: string
          suggestion_type: string
          user_id: string
          was_used?: boolean | null
        }
        Update: {
          created_at?: string
          id?: string
          room_id?: string | null
          suggestion_text?: string
          suggestion_type?: string
          user_id?: string
          was_used?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_coach_suggestions_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_game_participants: {
        Row: {
          game_room_id: string
          id: string
          joined_at: string
          score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          game_room_id: string
          id?: string
          joined_at?: string
          score?: number | null
          user_id: string
        }
        Update: {
          game_room_id?: string
          id?: string
          joined_at?: string
          score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_game_participants_game_room_id_fkey"
            columns: ["game_room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_game_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_game_rooms: {
        Row: {
          completed_at: string | null
          created_at: string
          current_players: number
          game_type: string
          host_id: string
          id: string
          max_players: number
          started_at: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_players?: number
          game_type: string
          host_id: string
          id?: string
          max_players?: number
          started_at?: string | null
          status?: string
          title: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_players?: number
          game_type?: string
          host_id?: string
          id?: string
          max_players?: number
          started_at?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      chatmate_messages: {
        Row: {
          created_at: string | null
          id: string
          is_ai_generated: boolean | null
          is_read: boolean | null
          message: string
          message_type: string | null
          room_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_ai_generated?: boolean | null
          is_read?: boolean | null
          message: string
          message_type?: string | null
          room_id: string
          sender_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_ai_generated?: boolean | null
          is_read?: boolean | null
          message?: string
          message_type?: string | null
          room_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_premium_visibility: {
        Row: {
          boost_weight: number
          created_at: string
          expires_at: string | null
          id: string
          priority_matching: boolean | null
          tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          boost_weight?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          priority_matching?: boolean | null
          tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          boost_weight?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          priority_matching?: boolean | null
          tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chatmate_reports: {
        Row: {
          admin_notes: string | null
          auto_action: string | null
          created_at: string | null
          description: string | null
          id: string
          reason: string
          reported_user_id: string
          reporter_user_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          room_id: string | null
          severity: number | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          auto_action?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          reason: string
          reported_user_id: string
          reporter_user_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          room_id?: string | null
          severity?: number | null
          status?: string | null
        }
        Update: {
          admin_notes?: string | null
          auto_action?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          reason?: string
          reported_user_id?: string
          reporter_user_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          room_id?: string | null
          severity?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_reports_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "chatmate_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      chatmate_rooms: {
        Row: {
          created_at: string | null
          id: string
          last_message_at: string | null
          match_id: string | null
          participant_ids: string[]
          room_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          match_id?: string | null
          participant_ids?: string[]
          room_type?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          match_id?: string | null
          participant_ids?: string[]
          room_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chatmate_rooms_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "chat_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      chess_rooms: {
        Row: {
          created_at: string
          game_state: Json | null
          guest_id: string | null
          host_id: string
          id: string
          name: string
          status: string
          updated_at: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_state?: Json | null
          guest_id?: string | null
          host_id: string
          id?: string
          name: string
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          game_state?: Json | null
          guest_id?: string | null
          host_id?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: []
      }
      cities: {
        Row: {
          country: string | null
          created_at: string | null
          currency: string | null
          id: string
          is_active: boolean | null
          name: string
          timezone: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          timezone?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          timezone?: string | null
        }
        Relationships: []
      }
      comment_reactions: {
        Row: {
          comment_id: string
          created_at: string | null
          id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string | null
          id?: string
          reaction_type: string
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string | null
          id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "post_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_notifications: {
        Row: {
          amount: number
          commission_id: string | null
          commission_type: string | null
          created_at: string
          id: string
          is_read: boolean | null
          message: string
          source_id: string | null
          source_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          commission_id?: string | null
          commission_type?: string | null
          created_at?: string
          id?: string
          is_read?: boolean | null
          message: string
          source_id?: string | null
          source_type: string
          user_id: string
        }
        Update: {
          amount?: number
          commission_id?: string | null
          commission_type?: string | null
          created_at?: string
          id?: string
          is_read?: boolean | null
          message?: string
          source_id?: string | null
          source_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          amount: number
          commission_type: string
          created_at: string
          from_user_id: string
          hold_reason: string | null
          hold_status: string | null
          hold_until: string | null
          id: string
          level: number
          notes: string | null
          payout_type: string | null
          purchase_id: string | null
          related_order_id: string | null
          scheduled_payout_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          commission_type: string
          created_at?: string
          from_user_id: string
          hold_reason?: string | null
          hold_status?: string | null
          hold_until?: string | null
          id?: string
          level: number
          notes?: string | null
          payout_type?: string | null
          purchase_id?: string | null
          related_order_id?: string | null
          scheduled_payout_date?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          commission_type?: string
          created_at?: string
          from_user_id?: string
          hold_reason?: string | null
          hold_status?: string | null
          hold_until?: string | null
          id?: string
          level?: number
          notes?: string | null
          payout_type?: string | null
          purchase_id?: string | null
          related_order_id?: string | null
          scheduled_payout_date?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commissions_from_user_id_fkey"
            columns: ["from_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_inquiries: {
        Row: {
          admin_notes: string | null
          admin_response: string | null
          ai_recommended_actions: Json | null
          conversation_history: Json | null
          created_at: string
          id: string
          message: string
          responded_at: string | null
          responded_by: string | null
          status: string | null
          subject: string | null
          updated_at: string
          visitor_email: string
          visitor_name: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          admin_response?: string | null
          ai_recommended_actions?: Json | null
          conversation_history?: Json | null
          created_at?: string
          id?: string
          message: string
          responded_at?: string | null
          responded_by?: string | null
          status?: string | null
          subject?: string | null
          updated_at?: string
          visitor_email: string
          visitor_name?: string | null
        }
        Update: {
          admin_notes?: string | null
          admin_response?: string | null
          ai_recommended_actions?: Json | null
          conversation_history?: Json | null
          created_at?: string
          id?: string
          message?: string
          responded_at?: string | null
          responded_by?: string | null
          status?: string | null
          subject?: string | null
          updated_at?: string
          visitor_email?: string
          visitor_name?: string | null
        }
        Relationships: []
      }
      content_creator_projects: {
        Row: {
          audio_url: string | null
          created_at: string | null
          credits_used: number | null
          id: string
          images: Json | null
          music_url: string | null
          research: string | null
          script: string | null
          status: string | null
          target_duration_seconds: number | null
          title: string
          topic: string | null
          updated_at: string | null
          user_id: string
          video_url: string | null
          voice_id: string | null
          voice_language: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          created_at?: string | null
          credits_used?: number | null
          id?: string
          images?: Json | null
          music_url?: string | null
          research?: string | null
          script?: string | null
          status?: string | null
          target_duration_seconds?: number | null
          title: string
          topic?: string | null
          updated_at?: string | null
          user_id: string
          video_url?: string | null
          voice_id?: string | null
          voice_language?: string | null
        }
        Update: {
          audio_url?: string | null
          created_at?: string | null
          credits_used?: number | null
          id?: string
          images?: Json | null
          music_url?: string | null
          research?: string | null
          script?: string | null
          status?: string | null
          target_duration_seconds?: number | null
          title?: string
          topic?: string | null
          updated_at?: string | null
          user_id?: string
          video_url?: string | null
          voice_id?: string | null
          voice_language?: string | null
        }
        Relationships: []
      }
      cookie_placement_settings: {
        Row: {
          capture_on: string[] | null
          cookie_duration_days: number | null
          cookie_name: string
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          placement_key: string
          placement_name: string
          priority: number | null
          tracking_pages: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          capture_on?: string[] | null
          cookie_duration_days?: number | null
          cookie_name: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          placement_key: string
          placement_name: string
          priority?: number | null
          tracking_pages?: string[] | null
          updated_at?: string | null
        }
        Update: {
          capture_on?: string[] | null
          cookie_duration_days?: number | null
          cookie_name?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          placement_key?: string
          placement_name?: string
          priority?: number | null
          tracking_pages?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      courier_audit_logs: {
        Row: {
          action: string
          changed_by: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          ip_address: string | null
          new_values: Json | null
          old_values: Json | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_by?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          changed_by?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
        }
        Relationships: []
      }
      courier_cod_transactions: {
        Row: {
          amount: number
          cash_received: number | null
          cash_returned: number | null
          created_at: string
          created_by: string | null
          hub_id: string | null
          id: string
          notes: string | null
          reference_number: string | null
          rider_id: string | null
          seller_id: string | null
          shipment_id: string
          status: string
          transaction_type: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          cash_received?: number | null
          cash_returned?: number | null
          created_at?: string
          created_by?: string | null
          hub_id?: string | null
          id?: string
          notes?: string | null
          reference_number?: string | null
          rider_id?: string | null
          seller_id?: string | null
          shipment_id: string
          status?: string
          transaction_type: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          amount?: number
          cash_received?: number | null
          cash_returned?: number | null
          created_at?: string
          created_by?: string | null
          hub_id?: string | null
          id?: string
          notes?: string | null
          reference_number?: string | null
          rider_id?: string | null
          seller_id?: string | null
          shipment_id?: string
          status?: string
          transaction_type?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_cod_transactions_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_cod_transactions_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_cod_transactions_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_hub_scans: {
        Row: {
          bag_number: string | null
          created_at: string
          destination_hub_id: string | null
          hub_id: string
          id: string
          linehaul_id: string | null
          notes: string | null
          scan_type: string
          scanned_by: string | null
          shipment_id: string
          sort_zone_code: string | null
        }
        ComputedFields: never
        Insert: {
          bag_number?: string | null
          created_at?: string
          destination_hub_id?: string | null
          hub_id: string
          id?: string
          linehaul_id?: string | null
          notes?: string | null
          scan_type: string
          scanned_by?: string | null
          shipment_id: string
          sort_zone_code?: string | null
        }
        Update: {
          bag_number?: string | null
          created_at?: string
          destination_hub_id?: string | null
          hub_id?: string
          id?: string
          linehaul_id?: string | null
          notes?: string | null
          scan_type?: string
          scanned_by?: string | null
          shipment_id?: string
          sort_zone_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_hub_scans_destination_hub_id_fkey"
            columns: ["destination_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_hub_scans_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_hub_scans_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_hubs: {
        Row: {
          address: string
          city: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          hub_code: string
          hub_name: string
          hub_type: string
          id: string
          is_active: boolean | null
          latitude: number | null
          longitude: number | null
          manager_id: string | null
          operating_hours: Json | null
          province: string
          updated_at: string
          zip_code: string | null
          zone_id: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          city: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          hub_code: string
          hub_name: string
          hub_type?: string
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_id?: string | null
          operating_hours?: Json | null
          province: string
          updated_at?: string
          zip_code?: string | null
          zone_id?: string | null
        }
        Update: {
          address?: string
          city?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          hub_code?: string
          hub_name?: string
          hub_type?: string
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_id?: string | null
          operating_hours?: Json | null
          province?: string
          updated_at?: string
          zip_code?: string | null
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_hubs_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "courier_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_linehaul_parcels: {
        Row: {
          bag_number: string | null
          created_at: string
          id: string
          linehaul_trip_id: string
          loaded_at: string | null
          shipment_id: string
          unloaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          bag_number?: string | null
          created_at?: string
          id?: string
          linehaul_trip_id: string
          loaded_at?: string | null
          shipment_id: string
          unloaded_at?: string | null
        }
        Update: {
          bag_number?: string | null
          created_at?: string
          id?: string
          linehaul_trip_id?: string
          loaded_at?: string | null
          shipment_id?: string
          unloaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_linehaul_parcels_linehaul_trip_id_fkey"
            columns: ["linehaul_trip_id"]
            isOneToOne: false
            referencedRelation: "courier_linehaul_trips"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_linehaul_parcels_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_linehaul_trips: {
        Row: {
          actual_arrival: string | null
          actual_departure: string | null
          created_at: string
          created_by: string | null
          destination_hub_id: string
          driver_name: string | null
          driver_phone: string | null
          id: string
          manifest_url: string | null
          notes: string | null
          origin_hub_id: string
          parcel_count: number | null
          scheduled_arrival: string | null
          scheduled_departure: string | null
          status: string
          total_weight_kg: number | null
          trip_code: string
          updated_at: string
          vehicle_plate: string | null
        }
        ComputedFields: never
        Insert: {
          actual_arrival?: string | null
          actual_departure?: string | null
          created_at?: string
          created_by?: string | null
          destination_hub_id: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          manifest_url?: string | null
          notes?: string | null
          origin_hub_id: string
          parcel_count?: number | null
          scheduled_arrival?: string | null
          scheduled_departure?: string | null
          status?: string
          total_weight_kg?: number | null
          trip_code: string
          updated_at?: string
          vehicle_plate?: string | null
        }
        Update: {
          actual_arrival?: string | null
          actual_departure?: string | null
          created_at?: string
          created_by?: string | null
          destination_hub_id?: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          manifest_url?: string | null
          notes?: string | null
          origin_hub_id?: string
          parcel_count?: number | null
          scheduled_arrival?: string | null
          scheduled_departure?: string | null
          status?: string
          total_weight_kg?: number | null
          trip_code?: string
          updated_at?: string
          vehicle_plate?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_linehaul_trips_destination_hub_id_fkey"
            columns: ["destination_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_linehaul_trips_origin_hub_id_fkey"
            columns: ["origin_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_notifications: {
        Row: {
          content: string | null
          created_at: string
          error_message: string | null
          id: string
          notification_type: string
          recipient: string
          sent_at: string | null
          shipment_id: string | null
          status: string
          template_key: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          notification_type: string
          recipient: string
          sent_at?: string | null
          shipment_id?: string | null
          status?: string
          template_key: string
          user_id?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          notification_type?: string
          recipient?: string
          sent_at?: string | null
          shipment_id?: string | null
          status?: string
          template_key?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_notifications_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_pricing_rules: {
        Row: {
          base_price: number
          cod_fee_minimum: number | null
          cod_fee_percent: number | null
          created_at: string
          destination_zone_id: string | null
          id: string
          insurance_percent: number | null
          is_active: boolean | null
          max_weight_kg: number | null
          min_weight_kg: number | null
          origin_zone_id: string | null
          price_per_kg: number | null
          priority: number | null
          rule_name: string
          updated_at: string
          volumetric_divisor: number | null
        }
        ComputedFields: never
        Insert: {
          base_price: number
          cod_fee_minimum?: number | null
          cod_fee_percent?: number | null
          created_at?: string
          destination_zone_id?: string | null
          id?: string
          insurance_percent?: number | null
          is_active?: boolean | null
          max_weight_kg?: number | null
          min_weight_kg?: number | null
          origin_zone_id?: string | null
          price_per_kg?: number | null
          priority?: number | null
          rule_name: string
          updated_at?: string
          volumetric_divisor?: number | null
        }
        Update: {
          base_price?: number
          cod_fee_minimum?: number | null
          cod_fee_percent?: number | null
          created_at?: string
          destination_zone_id?: string | null
          id?: string
          insurance_percent?: number | null
          is_active?: boolean | null
          max_weight_kg?: number | null
          min_weight_kg?: number | null
          origin_zone_id?: string | null
          price_per_kg?: number | null
          priority?: number | null
          rule_name?: string
          updated_at?: string
          volumetric_divisor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_pricing_rules_destination_zone_id_fkey"
            columns: ["destination_zone_id"]
            isOneToOne: false
            referencedRelation: "courier_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_pricing_rules_origin_zone_id_fkey"
            columns: ["origin_zone_id"]
            isOneToOne: false
            referencedRelation: "courier_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_rider_jobs: {
        Row: {
          accepted_at: string | null
          assigned_at: string | null
          cod_amount: number | null
          cod_collected: number | null
          completed_at: string | null
          created_at: string
          failure_reason: string | null
          id: string
          job_type: string
          notes: string | null
          priority: number | null
          proof_photo_url: string | null
          rider_id: string
          scan_type: string | null
          scanned_at: string | null
          scheduled_date: string | null
          scheduled_slot: string | null
          shipment_id: string
          started_at: string | null
          status: string
          target_address: string | null
          target_lat: number | null
          target_lng: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          assigned_at?: string | null
          cod_amount?: number | null
          cod_collected?: number | null
          completed_at?: string | null
          created_at?: string
          failure_reason?: string | null
          id?: string
          job_type: string
          notes?: string | null
          priority?: number | null
          proof_photo_url?: string | null
          rider_id: string
          scan_type?: string | null
          scanned_at?: string | null
          scheduled_date?: string | null
          scheduled_slot?: string | null
          shipment_id: string
          started_at?: string | null
          status?: string
          target_address?: string | null
          target_lat?: number | null
          target_lng?: number | null
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          assigned_at?: string | null
          cod_amount?: number | null
          cod_collected?: number | null
          completed_at?: string | null
          created_at?: string
          failure_reason?: string | null
          id?: string
          job_type?: string
          notes?: string | null
          priority?: number | null
          proof_photo_url?: string | null
          rider_id?: string
          scan_type?: string | null
          scanned_at?: string | null
          scheduled_date?: string | null
          scheduled_slot?: string | null
          shipment_id?: string
          started_at?: string | null
          status?: string
          target_address?: string | null
          target_lat?: number | null
          target_lng?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_rider_jobs_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_rider_jobs_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_rider_payouts: {
        Row: {
          account_name: string
          account_number: string
          admin_notes: string | null
          amount: number
          bank: string
          created_at: string
          id: string
          processed_at: string | null
          processed_by: string | null
          rider_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          admin_notes?: string | null
          amount: number
          bank: string
          created_at?: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          rider_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_name?: string
          account_number?: string
          admin_notes?: string | null
          amount?: number
          bank?: string
          created_at?: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          rider_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_rider_payouts_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_rider_turnovers: {
        Row: {
          actual_amount: number
          created_at: string
          discrepancy: number | null
          discrepancy_reason: string | null
          expected_amount: number
          hub_id: string
          id: string
          received_by: string | null
          resolution_notes: string | null
          rider_id: string
          shipment_count: number | null
          status: string
          turnover_date: string
          updated_at: string
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          actual_amount: number
          created_at?: string
          discrepancy?: never
          discrepancy_reason?: string | null
          expected_amount: number
          hub_id: string
          id?: string
          received_by?: string | null
          resolution_notes?: string | null
          rider_id: string
          shipment_count?: number | null
          status?: string
          turnover_date?: string
          updated_at?: string
          verified_by?: string | null
        }
        Update: {
          actual_amount?: number
          created_at?: string
          discrepancy?: never
          discrepancy_reason?: string | null
          expected_amount?: number
          hub_id?: string
          id?: string
          received_by?: string | null
          resolution_notes?: string | null
          rider_id?: string
          shipment_count?: number | null
          status?: string
          turnover_date?: string
          updated_at?: string
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_rider_turnovers_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_rider_turnovers_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_riders: {
        Row: {
          cash_limit: number | null
          created_at: string
          current_cash_on_hand: number | null
          current_lat: number | null
          current_lng: number | null
          hub_id: string | null
          id: string
          is_active: boolean | null
          is_available: boolean | null
          last_location_update: string | null
          license_number: string | null
          max_parcels_capacity: number | null
          rating: number | null
          rider_code: string
          total_deliveries: number | null
          updated_at: string
          user_id: string
          vehicle_plate: string | null
          vehicle_type: string | null
        }
        ComputedFields: never
        Insert: {
          cash_limit?: number | null
          created_at?: string
          current_cash_on_hand?: number | null
          current_lat?: number | null
          current_lng?: number | null
          hub_id?: string | null
          id?: string
          is_active?: boolean | null
          is_available?: boolean | null
          last_location_update?: string | null
          license_number?: string | null
          max_parcels_capacity?: number | null
          rating?: number | null
          rider_code: string
          total_deliveries?: number | null
          updated_at?: string
          user_id: string
          vehicle_plate?: string | null
          vehicle_type?: string | null
        }
        Update: {
          cash_limit?: number | null
          created_at?: string
          current_cash_on_hand?: number | null
          current_lat?: number | null
          current_lng?: number | null
          hub_id?: string | null
          id?: string
          is_active?: boolean | null
          is_available?: boolean | null
          last_location_update?: string | null
          license_number?: string | null
          max_parcels_capacity?: number | null
          rating?: number | null
          rider_code?: string
          total_deliveries?: number | null
          updated_at?: string
          user_id?: string
          vehicle_plate?: string | null
          vehicle_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_riders_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_seller_wallets: {
        Row: {
          available_balance: number
          created_at: string
          id: string
          pending_balance: number
          seller_id: string
          total_credited: number
          total_withdrawn: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_balance?: number
          created_at?: string
          id?: string
          pending_balance?: number
          seller_id: string
          total_credited?: number
          total_withdrawn?: number
          updated_at?: string
        }
        Update: {
          available_balance?: number
          created_at?: string
          id?: string
          pending_balance?: number
          seller_id?: string
          total_credited?: number
          total_withdrawn?: number
          updated_at?: string
        }
        Relationships: []
      }
      courier_shipments: {
        Row: {
          actual_weight_kg: number | null
          arrived_destination_hub_at: string | null
          arrived_origin_hub_at: string | null
          barcode_data: string | null
          billable_weight_kg: number | null
          cod_amount: number | null
          cod_fee: number | null
          cod_status: Database["public"]["Enums"]["cod_status"] | null
          created_at: string
          created_by: string | null
          current_hub_id: string | null
          declared_value: number | null
          delivered_at: string | null
          delivery_attempts: number | null
          delivery_notes: string | null
          delivery_rider_id: string | null
          description: string | null
          destination_hub_id: string | null
          destination_zone_id: string | null
          dispatched_at: string | null
          failure_reason: string | null
          height_cm: number | null
          id: string
          insurance_fee: number | null
          is_cod: boolean | null
          is_insured: boolean | null
          length_cm: number | null
          max_delivery_attempts: number | null
          order_id: string | null
          origin_hub_id: string | null
          origin_zone_id: string | null
          out_for_delivery_at: string | null
          package_type: string | null
          picked_up_at: string | null
          pickup_attempts: number | null
          pickup_rider_id: string | null
          pickup_scheduled_date: string | null
          pickup_scheduled_slot: string | null
          pod_photo_url: string | null
          pod_received_by: string | null
          pod_relation: string | null
          pod_signature_url: string | null
          receiver_address: string
          receiver_city: string
          receiver_email: string | null
          receiver_lat: number | null
          receiver_lng: number | null
          receiver_name: string
          receiver_phone: string
          receiver_province: string
          receiver_zip: string | null
          return_reason: string | null
          returned_at: string | null
          seller_id: string | null
          sender_address: string
          sender_city: string
          sender_email: string | null
          sender_lat: number | null
          sender_lng: number | null
          sender_name: string
          sender_phone: string
          sender_province: string
          sender_zip: string | null
          shipping_fee: number
          special_instructions: string | null
          status: Database["public"]["Enums"]["shipment_status"]
          total_charges: number
          tracking_number: string
          updated_at: string
          volumetric_weight_kg: number | null
          width_cm: number | null
        }
        ComputedFields: never
        Insert: {
          actual_weight_kg?: number | null
          arrived_destination_hub_at?: string | null
          arrived_origin_hub_at?: string | null
          barcode_data?: string | null
          billable_weight_kg?: number | null
          cod_amount?: number | null
          cod_fee?: number | null
          cod_status?: Database["public"]["Enums"]["cod_status"] | null
          created_at?: string
          created_by?: string | null
          current_hub_id?: string | null
          declared_value?: number | null
          delivered_at?: string | null
          delivery_attempts?: number | null
          delivery_notes?: string | null
          delivery_rider_id?: string | null
          description?: string | null
          destination_hub_id?: string | null
          destination_zone_id?: string | null
          dispatched_at?: string | null
          failure_reason?: string | null
          height_cm?: number | null
          id?: string
          insurance_fee?: number | null
          is_cod?: boolean | null
          is_insured?: boolean | null
          length_cm?: number | null
          max_delivery_attempts?: number | null
          order_id?: string | null
          origin_hub_id?: string | null
          origin_zone_id?: string | null
          out_for_delivery_at?: string | null
          package_type?: string | null
          picked_up_at?: string | null
          pickup_attempts?: number | null
          pickup_rider_id?: string | null
          pickup_scheduled_date?: string | null
          pickup_scheduled_slot?: string | null
          pod_photo_url?: string | null
          pod_received_by?: string | null
          pod_relation?: string | null
          pod_signature_url?: string | null
          receiver_address: string
          receiver_city: string
          receiver_email?: string | null
          receiver_lat?: number | null
          receiver_lng?: number | null
          receiver_name: string
          receiver_phone: string
          receiver_province: string
          receiver_zip?: string | null
          return_reason?: string | null
          returned_at?: string | null
          seller_id?: string | null
          sender_address: string
          sender_city: string
          sender_email?: string | null
          sender_lat?: number | null
          sender_lng?: number | null
          sender_name: string
          sender_phone: string
          sender_province: string
          sender_zip?: string | null
          shipping_fee?: number
          special_instructions?: string | null
          status?: Database["public"]["Enums"]["shipment_status"]
          total_charges?: number
          tracking_number: string
          updated_at?: string
          volumetric_weight_kg?: number | null
          width_cm?: number | null
        }
        Update: {
          actual_weight_kg?: number | null
          arrived_destination_hub_at?: string | null
          arrived_origin_hub_at?: string | null
          barcode_data?: string | null
          billable_weight_kg?: number | null
          cod_amount?: number | null
          cod_fee?: number | null
          cod_status?: Database["public"]["Enums"]["cod_status"] | null
          created_at?: string
          created_by?: string | null
          current_hub_id?: string | null
          declared_value?: number | null
          delivered_at?: string | null
          delivery_attempts?: number | null
          delivery_notes?: string | null
          delivery_rider_id?: string | null
          description?: string | null
          destination_hub_id?: string | null
          destination_zone_id?: string | null
          dispatched_at?: string | null
          failure_reason?: string | null
          height_cm?: number | null
          id?: string
          insurance_fee?: number | null
          is_cod?: boolean | null
          is_insured?: boolean | null
          length_cm?: number | null
          max_delivery_attempts?: number | null
          order_id?: string | null
          origin_hub_id?: string | null
          origin_zone_id?: string | null
          out_for_delivery_at?: string | null
          package_type?: string | null
          picked_up_at?: string | null
          pickup_attempts?: number | null
          pickup_rider_id?: string | null
          pickup_scheduled_date?: string | null
          pickup_scheduled_slot?: string | null
          pod_photo_url?: string | null
          pod_received_by?: string | null
          pod_relation?: string | null
          pod_signature_url?: string | null
          receiver_address?: string
          receiver_city?: string
          receiver_email?: string | null
          receiver_lat?: number | null
          receiver_lng?: number | null
          receiver_name?: string
          receiver_phone?: string
          receiver_province?: string
          receiver_zip?: string | null
          return_reason?: string | null
          returned_at?: string | null
          seller_id?: string | null
          sender_address?: string
          sender_city?: string
          sender_email?: string | null
          sender_lat?: number | null
          sender_lng?: number | null
          sender_name?: string
          sender_phone?: string
          sender_province?: string
          sender_zip?: string | null
          shipping_fee?: number
          special_instructions?: string | null
          status?: Database["public"]["Enums"]["shipment_status"]
          total_charges?: number
          tracking_number?: string
          updated_at?: string
          volumetric_weight_kg?: number | null
          width_cm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_shipments_current_hub_id_fkey"
            columns: ["current_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_delivery_rider_id_fkey"
            columns: ["delivery_rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_destination_hub_id_fkey"
            columns: ["destination_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_destination_zone_id_fkey"
            columns: ["destination_zone_id"]
            isOneToOne: false
            referencedRelation: "courier_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_origin_hub_id_fkey"
            columns: ["origin_hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_origin_zone_id_fkey"
            columns: ["origin_zone_id"]
            isOneToOne: false
            referencedRelation: "courier_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_shipments_pickup_rider_id_fkey"
            columns: ["pickup_rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_tracking_events: {
        Row: {
          created_at: string
          created_by: string | null
          event_description: string
          event_type: string
          hub_id: string | null
          id: string
          latitude: number | null
          location: string | null
          longitude: number | null
          photo_url: string | null
          rider_id: string | null
          scan_type: string | null
          shipment_id: string
          status: Database["public"]["Enums"]["shipment_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_description: string
          event_type: string
          hub_id?: string | null
          id?: string
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          photo_url?: string | null
          rider_id?: string | null
          scan_type?: string | null
          shipment_id: string
          status: Database["public"]["Enums"]["shipment_status"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_description?: string
          event_type?: string
          hub_id?: string | null
          id?: string
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          photo_url?: string | null
          rider_id?: string | null
          scan_type?: string | null
          shipment_id?: string
          status?: Database["public"]["Enums"]["shipment_status"]
        }
        Relationships: [
          {
            foreignKeyName: "courier_tracking_events_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "courier_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_tracking_events_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "courier_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_tracking_events_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_user_roles: {
        Row: {
          created_at: string
          hub_id: string | null
          id: string
          role: Database["public"]["Enums"]["courier_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hub_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["courier_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          hub_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["courier_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      courier_wallet_transactions: {
        Row: {
          amount: number
          balance_after: number
          balance_before: number
          created_at: string
          description: string | null
          id: string
          reference_number: string | null
          seller_id: string
          shipment_id: string | null
          status: string
          transaction_type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          balance_before: number
          created_at?: string
          description?: string | null
          id?: string
          reference_number?: string | null
          seller_id: string
          shipment_id?: string | null
          status?: string
          transaction_type: string
          wallet_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          balance_before?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_number?: string | null
          seller_id?: string
          shipment_id?: string | null
          status?: string
          transaction_type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_wallet_transactions_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "courier_shipments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "courier_seller_wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_zones: {
        Row: {
          barangay: string | null
          city: string | null
          created_at: string
          delivery_days: number | null
          id: string
          is_serviceable: boolean | null
          province: string | null
          region: string | null
          updated_at: string
          zip_code: string | null
          zone_code: string
          zone_name: string
        }
        ComputedFields: never
        Insert: {
          barangay?: string | null
          city?: string | null
          created_at?: string
          delivery_days?: number | null
          id?: string
          is_serviceable?: boolean | null
          province?: string | null
          region?: string | null
          updated_at?: string
          zip_code?: string | null
          zone_code: string
          zone_name: string
        }
        Update: {
          barangay?: string | null
          city?: string | null
          created_at?: string
          delivery_days?: number | null
          id?: string
          is_serviceable?: boolean | null
          province?: string | null
          region?: string | null
          updated_at?: string
          zip_code?: string | null
          zone_code?: string
          zone_name?: string
        }
        Relationships: []
      }
      credit_purchases: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string | null
          credits: number
          id: string
          payment_method: string
          processed_at: string | null
          processed_by: string | null
          proof_image_url: string | null
          receiver_account: string | null
          receiver_name: string | null
          reference_number: string | null
          referral_code: string | null
          sender_name: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string | null
          credits: number
          id?: string
          payment_method: string
          processed_at?: string | null
          processed_by?: string | null
          proof_image_url?: string | null
          receiver_account?: string | null
          receiver_name?: string | null
          reference_number?: string | null
          referral_code?: string | null
          sender_name?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string | null
          credits?: number
          id?: string
          payment_method?: string
          processed_at?: string | null
          processed_by?: string | null
          proof_image_url?: string | null
          receiver_account?: string | null
          receiver_name?: string | null
          reference_number?: string | null
          referral_code?: string | null
          sender_name?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cycle_count_items: {
        Row: {
          barcode_scanned: string | null
          counted_at: string | null
          counted_quantity: number | null
          created_at: string | null
          cycle_count_id: string
          expected_quantity: number
          id: string
          inventory_id: string | null
          notes: string | null
          sku_id: string
          variance: number | null
        }
        ComputedFields: never
        Insert: {
          barcode_scanned?: string | null
          counted_at?: string | null
          counted_quantity?: number | null
          created_at?: string | null
          cycle_count_id: string
          expected_quantity: number
          id?: string
          inventory_id?: string | null
          notes?: string | null
          sku_id: string
          variance?: number | null
        }
        Update: {
          barcode_scanned?: string | null
          counted_at?: string | null
          counted_quantity?: number | null
          created_at?: string | null
          cycle_count_id?: string
          expected_quantity?: number
          id?: string
          inventory_id?: string | null
          notes?: string | null
          sku_id?: string
          variance?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cycle_count_items_cycle_count_id_fkey"
            columns: ["cycle_count_id"]
            isOneToOne: false
            referencedRelation: "cycle_counts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cycle_count_items_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "warehouse_inventory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cycle_count_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
        ]
      }
      cycle_counts: {
        Row: {
          completed_at: string | null
          count_number: string
          counted_by: string | null
          created_at: string | null
          discrepancy_count: number | null
          id: string
          location_id: string | null
          notes: string | null
          scheduled_date: string | null
          started_at: string | null
          status: string | null
          verified_by: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          count_number: string
          counted_by?: string | null
          created_at?: string | null
          discrepancy_count?: number | null
          id?: string
          location_id?: string | null
          notes?: string | null
          scheduled_date?: string | null
          started_at?: string | null
          status?: string | null
          verified_by?: string | null
          warehouse_id: string
        }
        Update: {
          completed_at?: string | null
          count_number?: string
          counted_by?: string | null
          created_at?: string | null
          discrepancy_count?: number | null
          id?: string
          location_id?: string | null
          notes?: string | null
          scheduled_date?: string | null
          started_at?: string | null
          status?: string | null
          verified_by?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cycle_counts_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cycle_counts_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      deep_link_configs: {
        Row: {
          created_at: string | null
          entity_type: string
          id: string
          is_active: boolean | null
          path_pattern: string
          preload_metadata: boolean | null
          requires_auth: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          entity_type: string
          id?: string
          is_active?: boolean | null
          path_pattern: string
          preload_metadata?: boolean | null
          requires_auth?: boolean | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          entity_type?: string
          id?: string
          is_active?: boolean | null
          path_pattern?: string
          preload_metadata?: boolean | null
          requires_auth?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      delivery_assignments: {
        Row: {
          created_at: string | null
          customer_address: string | null
          customer_latitude: number | null
          customer_longitude: number | null
          customer_name: string | null
          customer_phone: string | null
          delivered_at: string | null
          delivery_fee: number | null
          distance_km: number | null
          estimated_time_minutes: number | null
          id: string
          notes: string | null
          order_id: string
          picked_up_at: string | null
          pickup_address: string | null
          pickup_latitude: number | null
          pickup_longitude: number | null
          rider_credits_deducted: number | null
          rider_id: string
          status: string
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_address?: string | null
          customer_latitude?: number | null
          customer_longitude?: number | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_fee?: number | null
          distance_km?: number | null
          estimated_time_minutes?: number | null
          id?: string
          notes?: string | null
          order_id: string
          picked_up_at?: string | null
          pickup_address?: string | null
          pickup_latitude?: number | null
          pickup_longitude?: number | null
          rider_credits_deducted?: number | null
          rider_id: string
          status?: string
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          customer_address?: string | null
          customer_latitude?: number | null
          customer_longitude?: number | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_fee?: number | null
          distance_km?: number | null
          estimated_time_minutes?: number | null
          id?: string
          notes?: string | null
          order_id?: string
          picked_up_at?: string | null
          pickup_address?: string | null
          pickup_latitude?: number | null
          pickup_longitude?: number | null
          rider_credits_deducted?: number | null
          rider_id?: string
          status?: string
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_assignments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_assignments_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_assignments_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_personnel: {
        Row: {
          assigned_vehicle_id: string | null
          created_at: string
          email: string | null
          full_name: string
          hire_date: string | null
          id: string
          license_number: string | null
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_vehicle_id?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          hire_date?: string | null
          id?: string
          license_number?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          assigned_vehicle_id?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          hire_date?: string | null
          id?: string
          license_number?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_personnel_assigned_vehicle_id_fkey"
            columns: ["assigned_vehicle_id"]
            isOneToOne: false
            referencedRelation: "delivery_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_pricing: {
        Row: {
          base_fee: number | null
          city_id: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          max_fee: number | null
          min_fee: number | null
          peak_multiplier: number | null
          per_km_fee: number | null
        }
        ComputedFields: never
        Insert: {
          base_fee?: number | null
          city_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_fee?: number | null
          min_fee?: number | null
          peak_multiplier?: number | null
          per_km_fee?: number | null
        }
        Update: {
          base_fee?: number | null
          city_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_fee?: number | null
          min_fee?: number | null
          peak_multiplier?: number | null
          per_km_fee?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_pricing_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_riders: {
        Row: {
          admin_notes: string | null
          approved_at: string | null
          approved_by: string | null
          city_id: string | null
          created_at: string | null
          current_latitude: number | null
          current_longitude: number | null
          id: string
          id_back_url: string | null
          id_front_url: string | null
          is_available: boolean | null
          license_number: string | null
          rating: number | null
          selfie_url: string | null
          status: string
          total_deliveries: number | null
          updated_at: string | null
          user_id: string
          vehicle_type: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          city_id?: string | null
          created_at?: string | null
          current_latitude?: number | null
          current_longitude?: number | null
          id?: string
          id_back_url?: string | null
          id_front_url?: string | null
          is_available?: boolean | null
          license_number?: string | null
          rating?: number | null
          selfie_url?: string | null
          status?: string
          total_deliveries?: number | null
          updated_at?: string | null
          user_id: string
          vehicle_type?: string | null
        }
        Update: {
          admin_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          city_id?: string | null
          created_at?: string | null
          current_latitude?: number | null
          current_longitude?: number | null
          id?: string
          id_back_url?: string | null
          id_front_url?: string | null
          is_available?: boolean | null
          license_number?: string | null
          rating?: number | null
          selfie_url?: string | null
          status?: string
          total_deliveries?: number | null
          updated_at?: string | null
          user_id?: string
          vehicle_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_riders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_riders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_vehicles: {
        Row: {
          capacity_kg: number | null
          capacity_volume_cbm: number | null
          created_at: string
          current_driver_id: string | null
          id: string
          notes: string | null
          plate_number: string | null
          status: string
          updated_at: string
          vehicle_name: string
          vehicle_type: string
        }
        ComputedFields: never
        Insert: {
          capacity_kg?: number | null
          capacity_volume_cbm?: number | null
          created_at?: string
          current_driver_id?: string | null
          id?: string
          notes?: string | null
          plate_number?: string | null
          status?: string
          updated_at?: string
          vehicle_name: string
          vehicle_type: string
        }
        Update: {
          capacity_kg?: number | null
          capacity_volume_cbm?: number | null
          created_at?: string
          current_driver_id?: string | null
          id?: string
          notes?: string | null
          plate_number?: string | null
          status?: string
          updated_at?: string
          vehicle_name?: string
          vehicle_type?: string
        }
        Relationships: []
      }
      delivery_zones: {
        Row: {
          base_delivery_fee: number | null
          city_id: string
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          per_km_fee: number | null
          polygon_coordinates: Json | null
        }
        ComputedFields: never
        Insert: {
          base_delivery_fee?: number | null
          city_id: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          per_km_fee?: number | null
          polygon_coordinates?: Json | null
        }
        Update: {
          base_delivery_fee?: number | null
          city_id?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          per_km_fee?: number | null
          polygon_coordinates?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_zones_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      diamond_marketplace: {
        Row: {
          created_at: string
          diamond_amount: number
          id: string
          price_per_diamond: number
          seller_id: string
          status: string
          total_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diamond_amount: number
          id?: string
          price_per_diamond: number
          seller_id: string
          status?: string
          total_price: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          diamond_amount?: number
          id?: string
          price_per_diamond?: number
          seller_id?: string
          status?: string
          total_price?: number
          updated_at?: string
        }
        Relationships: []
      }
      diamond_transactions: {
        Row: {
          buyer_id: string
          created_at: string
          diamond_amount: number
          id: string
          listing_id: string
          seller_id: string
          status: string
          total_price: number
          transaction_type: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string
          diamond_amount: number
          id?: string
          listing_id: string
          seller_id: string
          status?: string
          total_price: number
          transaction_type?: string
        }
        Update: {
          buyer_id?: string
          created_at?: string
          diamond_amount?: number
          id?: string
          listing_id?: string
          seller_id?: string
          status?: string
          total_price?: number
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "diamond_transactions_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "diamond_marketplace"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_dispatch_scores: {
        Row: {
          acceptance_score: number | null
          created_at: string | null
          distance_score: number | null
          driver_id: string
          id: string
          idle_score: number | null
          order_id: string | null
          rating_score: number | null
          total_score: number | null
          was_accepted: boolean | null
          was_assigned: boolean | null
        }
        ComputedFields: never
        Insert: {
          acceptance_score?: number | null
          created_at?: string | null
          distance_score?: number | null
          driver_id: string
          id?: string
          idle_score?: number | null
          order_id?: string | null
          rating_score?: number | null
          total_score?: number | null
          was_accepted?: boolean | null
          was_assigned?: boolean | null
        }
        Update: {
          acceptance_score?: number | null
          created_at?: string | null
          distance_score?: number | null
          driver_id?: string
          id?: string
          idle_score?: number | null
          order_id?: string | null
          rating_score?: number | null
          total_score?: number | null
          was_accepted?: boolean | null
          was_assigned?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_dispatch_scores_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_dispatch_scores_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_locations: {
        Row: {
          created_at: string | null
          driver_id: string
          heading: number | null
          id: string
          latitude: number
          longitude: number
          order_id: string | null
          speed: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          driver_id: string
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          order_id?: string | null
          speed?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          driver_id?: string
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          order_id?: string | null
          speed?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_locations_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_tips: {
        Row: {
          amount: number
          created_at: string | null
          customer_id: string
          driver_id: string
          id: string
          order_id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          customer_id: string
          driver_id: string
          id?: string
          order_id: string
          status?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          customer_id?: string
          driver_id?: string
          id?: string
          order_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_tips_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_tips_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_wallets: {
        Row: {
          balance: number | null
          created_at: string | null
          driver_id: string
          id: string
          pending_withdrawal: number | null
          total_earnings: number | null
          total_tips: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          created_at?: string | null
          driver_id: string
          id?: string
          pending_withdrawal?: number | null
          total_earnings?: number | null
          total_tips?: number | null
          updated_at?: string | null
        }
        Update: {
          balance?: number | null
          created_at?: string | null
          driver_id?: string
          id?: string
          pending_withdrawal?: number | null
          total_earnings?: number | null
          total_tips?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_wallets_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_unilevel_levels: {
        Row: {
          commission_percentage: number
          created_at: string | null
          id: string
          is_active: boolean | null
          level_name: string
          level_number: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          commission_percentage?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          level_name: string
          level_number: number
          updated_at?: string | null
        }
        Update: {
          commission_percentage?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          level_name?: string
          level_number?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      email_automations: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          name: string
          subject: string
          trigger_delay_hours: number | null
          trigger_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          subject: string
          trigger_delay_hours?: number | null
          trigger_type: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          subject?: string
          trigger_delay_hours?: number | null
          trigger_type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      email_change_requests: {
        Row: {
          completed_at: string | null
          created_at: string
          expires_at: string
          id: string
          new_email: string
          old_email: string
          reason: string | null
          status: string
          user_id: string
          verification_token: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          new_email: string
          old_email: string
          reason?: string | null
          status?: string
          user_id: string
          verification_token: string
          verified_at?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          new_email?: string
          old_email?: string
          reason?: string | null
          status?: string
          user_id?: string
          verification_token?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      error_reports: {
        Row: {
          admin_notes: string | null
          browser_info: string | null
          console_logs: Json | null
          created_at: string
          device_info: string | null
          error_description: string
          error_title: string
          error_type: string
          id: string
          page_url: string | null
          priority: string | null
          resolved_at: string | null
          resolved_by: string | null
          screenshot_url: string | null
          status: string
          updated_at: string
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          browser_info?: string | null
          console_logs?: Json | null
          created_at?: string
          device_info?: string | null
          error_description: string
          error_title: string
          error_type?: string
          id?: string
          page_url?: string | null
          priority?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          browser_info?: string | null
          console_logs?: Json | null
          created_at?: string
          device_info?: string | null
          error_description?: string
          error_title?: string
          error_type?: string
          id?: string
          page_url?: string | null
          priority?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      feature_commission_earnings: {
        Row: {
          amount: number
          buyer_id: string
          created_at: string
          earner_id: string
          feature_key: string
          id: string
          level: number
          sale_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          buyer_id: string
          created_at?: string
          earner_id: string
          feature_key: string
          id?: string
          level: number
          sale_id: string
        }
        Update: {
          amount?: number
          buyer_id?: string
          created_at?: string
          earner_id?: string
          feature_key?: string
          id?: string
          level?: number
          sale_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feature_commission_earnings_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "feature_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_sales: {
        Row: {
          amount: number
          commissions_paid: number
          created_at: string
          feature_key: string
          id: string
          payment_method: string | null
          source_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          commissions_paid?: number
          created_at?: string
          feature_key: string
          id?: string
          payment_method?: string | null
          source_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          commissions_paid?: number
          created_at?: string
          feature_key?: string
          id?: string
          payment_method?: string | null
          source_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      file_uploads: {
        Row: {
          base64_data: string | null
          bucket: string
          content_type: string | null
          created_at: string
          file_name: string
          id: string
          path: string
          size_bytes: number | null
          storage_url: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          base64_data?: string | null
          bucket: string
          content_type?: string | null
          created_at?: string
          file_name: string
          id?: string
          path: string
          size_bytes?: number | null
          storage_url?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          base64_data?: string | null
          bucket?: string
          content_type?: string | null
          created_at?: string
          file_name?: string
          id?: string
          path?: string
          size_bytes?: number | null
          storage_url?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      food_categories: {
        Row: {
          created_at: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      food_item_addons: {
        Row: {
          created_at: string | null
          id: string
          is_available: boolean | null
          item_id: string
          name: string
          price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_available?: boolean | null
          item_id: string
          name: string
          price?: number
        }
        Update: {
          created_at?: string | null
          id?: string
          is_available?: boolean | null
          item_id?: string
          name?: string
          price?: number
        }
        Relationships: [
          {
            foreignKeyName: "food_item_addons_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "food_items"
            referencedColumns: ["id"]
          },
        ]
      }
      food_item_variations: {
        Row: {
          created_at: string | null
          id: string
          is_required: boolean | null
          item_id: string
          name: string
          options: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_required?: boolean | null
          item_id: string
          name: string
          options?: NonNullable<Json>
        }
        Update: {
          created_at?: string | null
          id?: string
          is_required?: boolean | null
          item_id?: string
          name?: string
          options?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "food_item_variations_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "food_items"
            referencedColumns: ["id"]
          },
        ]
      }
      food_items: {
        Row: {
          bulk_enabled: boolean | null
          bulk_min_quantity: number | null
          bulk_price: number | null
          category: string | null
          commission_tier: string | null
          created_at: string | null
          description: string | null
          diamond_reward: number | null
          id: string
          image_url: string | null
          is_available: boolean | null
          is_featured: boolean | null
          is_promotable: boolean | null
          is_sponsored: boolean | null
          menu_id: string | null
          name: string
          preparation_time: string | null
          price: number
          promotable_at: string | null
          referral_commission_diamonds: number | null
          sponsored_until: string | null
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          bulk_enabled?: boolean | null
          bulk_min_quantity?: number | null
          bulk_price?: number | null
          category?: string | null
          commission_tier?: string | null
          created_at?: string | null
          description?: string | null
          diamond_reward?: number | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          is_featured?: boolean | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          menu_id?: string | null
          name: string
          preparation_time?: string | null
          price: number
          promotable_at?: string | null
          referral_commission_diamonds?: number | null
          sponsored_until?: string | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          bulk_enabled?: boolean | null
          bulk_min_quantity?: number | null
          bulk_price?: number | null
          category?: string | null
          commission_tier?: string | null
          created_at?: string | null
          description?: string | null
          diamond_reward?: number | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          is_featured?: boolean | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          menu_id?: string | null
          name?: string
          preparation_time?: string | null
          price?: number
          promotable_at?: string | null
          referral_commission_diamonds?: number | null
          sponsored_until?: string | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_items_menu_id_fkey"
            columns: ["menu_id"]
            isOneToOne: false
            referencedRelation: "food_menus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_items_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      food_menus: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_menus_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      food_order_items: {
        Row: {
          created_at: string | null
          id: string
          item_id: string
          item_name: string | null
          order_id: string
          quantity: number
          special_instructions: string | null
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          item_id: string
          item_name?: string | null
          order_id: string
          quantity?: number
          special_instructions?: string | null
          subtotal: number
          unit_price: number
        }
        Update: {
          created_at?: string | null
          id?: string
          item_id?: string
          item_name?: string | null
          order_id?: string
          quantity?: number
          special_instructions?: string | null
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "food_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "food_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      food_orders: {
        Row: {
          city_id: string | null
          created_at: string | null
          customer_id: string
          customer_name: string | null
          customer_phone: string | null
          delivery_address: string | null
          delivery_fee: number | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          diamond_reward: number | null
          distance_km: number | null
          dropoff_lat: number | null
          dropoff_lng: number | null
          estimated_time_minutes: number | null
          id: string
          notes: string | null
          order_number: string
          paid_with_credits: boolean | null
          payment_method: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          referrer_id: string | null
          rider_id: string | null
          status: string | null
          subtotal: number
          surge_multiplier: number | null
          total_amount: number
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          city_id?: string | null
          created_at?: string | null
          customer_id: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address?: string | null
          delivery_fee?: number | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          diamond_reward?: number | null
          distance_km?: number | null
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          estimated_time_minutes?: number | null
          id?: string
          notes?: string | null
          order_number: string
          paid_with_credits?: boolean | null
          payment_method?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          referrer_id?: string | null
          rider_id?: string | null
          status?: string | null
          subtotal: number
          surge_multiplier?: number | null
          total_amount: number
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          city_id?: string | null
          created_at?: string | null
          customer_id?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address?: string | null
          delivery_fee?: number | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          diamond_reward?: number | null
          distance_km?: number | null
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          estimated_time_minutes?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          paid_with_credits?: boolean | null
          payment_method?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          referrer_id?: string | null
          rider_id?: string | null
          status?: string | null
          subtotal?: number
          surge_multiplier?: number | null
          total_amount?: number
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_orders_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "delivery_riders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      food_payments: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          order_id: string
          paid_at: string | null
          payment_method: string
          payment_reference: string | null
          payment_status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          order_id: string
          paid_at?: string | null
          payment_method: string
          payment_reference?: string | null
          payment_status?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          order_id?: string
          paid_at?: string | null
          payment_method?: string
          payment_reference?: string | null
          payment_status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      food_vendors: {
        Row: {
          address: string | null
          admin_notes: string | null
          allow_waitlist: boolean | null
          approval_status: string | null
          banner_url: string | null
          category_id: string | null
          city_id: string | null
          closing_time: string | null
          cover_image_url: string | null
          created_at: string | null
          cuisine_type: string | null
          default_table_duration_hours: number | null
          delivers_to_all_areas: boolean | null
          delivery_fee: number | null
          estimated_delivery_time: string | null
          hourly_extension_fee: number | null
          id: string
          is_active: boolean | null
          is_open: boolean | null
          is_sponsored: boolean | null
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          minimum_order: number | null
          name: string
          opening_time: string | null
          owner_id: string
          phone: string | null
          rating: number | null
          service_radius_km: number | null
          sponsored_until: string | null
          total_orders: number | null
          total_tables: number | null
          updated_at: string | null
          waitlist_buffer_minutes: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          admin_notes?: string | null
          allow_waitlist?: boolean | null
          approval_status?: string | null
          banner_url?: string | null
          category_id?: string | null
          city_id?: string | null
          closing_time?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          cuisine_type?: string | null
          default_table_duration_hours?: number | null
          delivers_to_all_areas?: boolean | null
          delivery_fee?: number | null
          estimated_delivery_time?: string | null
          hourly_extension_fee?: number | null
          id?: string
          is_active?: boolean | null
          is_open?: boolean | null
          is_sponsored?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          minimum_order?: number | null
          name: string
          opening_time?: string | null
          owner_id: string
          phone?: string | null
          rating?: number | null
          service_radius_km?: number | null
          sponsored_until?: string | null
          total_orders?: number | null
          total_tables?: number | null
          updated_at?: string | null
          waitlist_buffer_minutes?: number | null
        }
        Update: {
          address?: string | null
          admin_notes?: string | null
          allow_waitlist?: boolean | null
          approval_status?: string | null
          banner_url?: string | null
          category_id?: string | null
          city_id?: string | null
          closing_time?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          cuisine_type?: string | null
          default_table_duration_hours?: number | null
          delivers_to_all_areas?: boolean | null
          delivery_fee?: number | null
          estimated_delivery_time?: string | null
          hourly_extension_fee?: number | null
          id?: string
          is_active?: boolean | null
          is_open?: boolean | null
          is_sponsored?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          minimum_order?: number | null
          name?: string
          opening_time?: string | null
          owner_id?: string
          phone?: string | null
          rating?: number | null
          service_radius_km?: number | null
          sponsored_until?: string | null
          total_orders?: number | null
          total_tables?: number | null
          updated_at?: string | null
          waitlist_buffer_minutes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "food_vendors_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "food_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_vendors_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_order_items: {
        Row: {
          barcode_scanned: string | null
          created_at: string | null
          fulfillment_id: string
          id: string
          inventory_id: string | null
          location_id: string | null
          order_item_id: string | null
          packed_at: string | null
          picked_at: string | null
          quantity_ordered: number
          quantity_packed: number | null
          quantity_picked: number | null
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          barcode_scanned?: string | null
          created_at?: string | null
          fulfillment_id: string
          id?: string
          inventory_id?: string | null
          location_id?: string | null
          order_item_id?: string | null
          packed_at?: string | null
          picked_at?: string | null
          quantity_ordered: number
          quantity_packed?: number | null
          quantity_picked?: number | null
          sku_id: string
        }
        Update: {
          barcode_scanned?: string | null
          created_at?: string | null
          fulfillment_id?: string
          id?: string
          inventory_id?: string | null
          location_id?: string | null
          order_item_id?: string | null
          packed_at?: string | null
          picked_at?: string | null
          quantity_ordered?: number
          quantity_packed?: number | null
          quantity_picked?: number | null
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_order_items_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_order_items_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "warehouse_inventory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_order_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_order_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_orders: {
        Row: {
          assigned_packer: string | null
          assigned_picker: string | null
          courier: string | null
          created_at: string | null
          fulfillment_number: string
          id: string
          notes: string | null
          order_id: string
          packed_at: string | null
          picked_at: string | null
          priority: number | null
          seller_id: string | null
          shipped_at: string | null
          shipping_label_url: string | null
          status: Database["public"]["Enums"]["fulfillment_status"] | null
          tracking_number: string | null
          updated_at: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_packer?: string | null
          assigned_picker?: string | null
          courier?: string | null
          created_at?: string | null
          fulfillment_number: string
          id?: string
          notes?: string | null
          order_id: string
          packed_at?: string | null
          picked_at?: string | null
          priority?: number | null
          seller_id?: string | null
          shipped_at?: string | null
          shipping_label_url?: string | null
          status?: Database["public"]["Enums"]["fulfillment_status"] | null
          tracking_number?: string | null
          updated_at?: string | null
          warehouse_id: string
        }
        Update: {
          assigned_packer?: string | null
          assigned_picker?: string | null
          courier?: string | null
          created_at?: string | null
          fulfillment_number?: string
          id?: string
          notes?: string | null
          order_id?: string
          packed_at?: string | null
          picked_at?: string | null
          priority?: number | null
          seller_id?: string | null
          shipped_at?: string | null
          shipping_label_url?: string | null
          status?: Database["public"]["Enums"]["fulfillment_status"] | null
          tracking_number?: string | null
          updated_at?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_orders_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      game_categories: {
        Row: {
          color_from: string
          color_to: string
          created_at: string | null
          description: string | null
          entry_cost_diamonds: number | null
          game_type: string
          icon: string
          id: string
          is_active: boolean | null
          min_level_required: number | null
          name: string
          slug: string
          updated_at: string | null
          wrong_answer_penalty: number | null
        }
        ComputedFields: never
        Insert: {
          color_from: string
          color_to: string
          created_at?: string | null
          description?: string | null
          entry_cost_diamonds?: number | null
          game_type?: string
          icon: string
          id?: string
          is_active?: boolean | null
          min_level_required?: number | null
          name: string
          slug: string
          updated_at?: string | null
          wrong_answer_penalty?: number | null
        }
        Update: {
          color_from?: string
          color_to?: string
          created_at?: string | null
          description?: string | null
          entry_cost_diamonds?: number | null
          game_type?: string
          icon?: string
          id?: string
          is_active?: boolean | null
          min_level_required?: number | null
          name?: string
          slug?: string
          updated_at?: string | null
          wrong_answer_penalty?: number | null
        }
        Relationships: []
      }
      game_level_completions: {
        Row: {
          category_id: string
          completed_at: string
          diamonds_earned: number
          id: string
          level_number: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          completed_at?: string
          diamonds_earned?: number
          id?: string
          level_number: number
          user_id: string
        }
        Update: {
          category_id?: string
          completed_at?: string
          diamonds_earned?: number
          id?: string
          level_number?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_level_completions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "game_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receiving: {
        Row: {
          created_at: string | null
          grn_number: string
          id: string
          notes: string | null
          po_id: string | null
          received_at: string | null
          received_by: string | null
          status: string | null
          supplier_id: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          grn_number: string
          id?: string
          notes?: string | null
          po_id?: string | null
          received_at?: string | null
          received_by?: string | null
          status?: string | null
          supplier_id?: string | null
          warehouse_id: string
        }
        Update: {
          created_at?: string | null
          grn_number?: string
          id?: string
          notes?: string | null
          po_id?: string | null
          received_at?: string | null
          received_by?: string | null
          status?: string | null
          supplier_id?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receiving_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receiving_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receiving_items: {
        Row: {
          barcode_scanned: string | null
          condition: string | null
          created_at: string | null
          expiry_date: string | null
          grn_id: string
          id: string
          location_id: string | null
          lot_number: string | null
          notes: string | null
          po_item_id: string | null
          quantity_damaged: number | null
          quantity_received: number
          scanned_at: string | null
          serial_number: string | null
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          barcode_scanned?: string | null
          condition?: string | null
          created_at?: string | null
          expiry_date?: string | null
          grn_id: string
          id?: string
          location_id?: string | null
          lot_number?: string | null
          notes?: string | null
          po_item_id?: string | null
          quantity_damaged?: number | null
          quantity_received: number
          scanned_at?: string | null
          serial_number?: string | null
          sku_id: string
        }
        Update: {
          barcode_scanned?: string | null
          condition?: string | null
          created_at?: string | null
          expiry_date?: string | null
          grn_id?: string
          id?: string
          location_id?: string | null
          lot_number?: string | null
          notes?: string | null
          po_item_id?: string | null
          quantity_damaged?: number | null
          quantity_received?: number
          scanned_at?: string | null
          serial_number?: string | null
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receiving_items_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "goods_receiving"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receiving_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receiving_items_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receiving_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          is_admin: boolean | null
          joined_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          is_admin?: boolean | null
          joined_at?: string | null
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          is_admin?: boolean | null
          joined_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_messages: {
        Row: {
          content: string
          created_at: string | null
          deleted_at: string | null
          edited_at: string | null
          group_id: string
          id: string
          parent_message_id: string | null
          pinned: boolean | null
          pinned_at: string | null
          pinned_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          deleted_at?: string | null
          edited_at?: string | null
          group_id: string
          id?: string
          parent_message_id?: string | null
          pinned?: boolean | null
          pinned_at?: string | null
          pinned_by?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          deleted_at?: string | null
          edited_at?: string | null
          group_id?: string
          id?: string
          parent_message_id?: string | null
          pinned?: boolean | null
          pinned_at?: string | null
          pinned_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_messages_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "group_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string | null
          created_by: string
          description: string | null
          id: string
          is_private: boolean | null
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by: string
          description?: string | null
          id?: string
          is_private?: boolean | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          description?: string | null
          id?: string
          is_private?: boolean | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      guess_song_levels: {
        Row: {
          created_at: string | null
          credits_to_play: number
          diamonds_reward: number
          difficulty: string
          id: string
          is_active: boolean | null
          level_number: number
          notes: string | null
          sample_length_seconds: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          credits_to_play?: number
          diamonds_reward?: number
          difficulty: string
          id?: string
          is_active?: boolean | null
          level_number: number
          notes?: string | null
          sample_length_seconds?: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          credits_to_play?: number
          diamonds_reward?: number
          difficulty?: string
          id?: string
          is_active?: boolean | null
          level_number?: number
          notes?: string | null
          sample_length_seconds?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      guess_song_progress: {
        Row: {
          completed_at: string | null
          credits_spent: number | null
          diamonds_earned: number | null
          id: string
          level_number: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          credits_spent?: number | null
          diamonds_earned?: number | null
          id?: string
          level_number: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          credits_spent?: number | null
          diamonds_earned?: number | null
          id?: string
          level_number?: number
          user_id?: string
        }
        Relationships: []
      }
      guess_song_tracks: {
        Row: {
          artist: string
          audio_url: string
          created_at: string | null
          difficulty: number
          id: string
          is_active: boolean | null
          sample_start_seconds: number | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          artist: string
          audio_url: string
          created_at?: string | null
          difficulty: number
          id?: string
          is_active?: boolean | null
          sample_start_seconds?: number | null
          title: string
          updated_at?: string | null
        }
        Update: {
          artist?: string
          audio_url?: string
          created_at?: string | null
          difficulty?: number
          id?: string
          is_active?: boolean | null
          sample_start_seconds?: number | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      installment_applications: {
        Row: {
          address: string | null
          admin_notes: string | null
          birthdate: string | null
          created_at: string | null
          downpayment_amount: number | null
          downpayment_paid: boolean | null
          full_name: string | null
          id: string
          id_document_url: string | null
          id_number: string | null
          id_type: string | null
          interest_rate: number
          monthly_payment: number
          offer_id: string | null
          order_id: string | null
          payment_method: string | null
          payment_proof_url: string | null
          payment_reference: string | null
          phone_number: string | null
          product_id: string
          proof_of_income_url: string | null
          provider_id: string
          selfie_url: string | null
          status: string
          term_months: number
          total_amount: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          admin_notes?: string | null
          birthdate?: string | null
          created_at?: string | null
          downpayment_amount?: number | null
          downpayment_paid?: boolean | null
          full_name?: string | null
          id?: string
          id_document_url?: string | null
          id_number?: string | null
          id_type?: string | null
          interest_rate?: number
          monthly_payment: number
          offer_id?: string | null
          order_id?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          phone_number?: string | null
          product_id: string
          proof_of_income_url?: string | null
          provider_id: string
          selfie_url?: string | null
          status?: string
          term_months: number
          total_amount: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: string | null
          admin_notes?: string | null
          birthdate?: string | null
          created_at?: string | null
          downpayment_amount?: number | null
          downpayment_paid?: boolean | null
          full_name?: string | null
          id?: string
          id_document_url?: string | null
          id_number?: string | null
          id_type?: string | null
          interest_rate?: number
          monthly_payment?: number
          offer_id?: string | null
          order_id?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          phone_number?: string | null
          product_id?: string
          proof_of_income_url?: string | null
          provider_id?: string
          selfie_url?: string | null
          status?: string
          term_months?: number
          total_amount?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "installment_applications_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "user_installment_offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_applications_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "installment_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      installment_payment_methods: {
        Row: {
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          is_enabled: boolean
          method_key: string
          method_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_enabled?: boolean
          method_key: string
          method_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_enabled?: boolean
          method_key?: string
          method_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      installment_providers: {
        Row: {
          available_terms: number[] | null
          created_at: string | null
          description: string | null
          id: string
          interest_rate_percent: number | null
          is_active: boolean | null
          logo_url: string | null
          max_amount: number | null
          min_amount: number | null
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          available_terms?: number[] | null
          created_at?: string | null
          description?: string | null
          id?: string
          interest_rate_percent?: number | null
          is_active?: boolean | null
          logo_url?: string | null
          max_amount?: number | null
          min_amount?: number | null
          name: string
          updated_at?: string | null
        }
        Update: {
          available_terms?: number[] | null
          created_at?: string | null
          description?: string | null
          id?: string
          interest_rate_percent?: number | null
          is_active?: boolean | null
          logo_url?: string | null
          max_amount?: number | null
          min_amount?: number | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      inventory: {
        Row: {
          barcode: string | null
          created_at: string
          food_item_id: string | null
          id: string
          last_restocked_at: string | null
          location: string | null
          max_stock_level: number | null
          min_stock_level: number
          notes: string | null
          product_id: string | null
          reorder_point: number | null
          sku: string | null
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          barcode?: string | null
          created_at?: string
          food_item_id?: string | null
          id?: string
          last_restocked_at?: string | null
          location?: string | null
          max_stock_level?: number | null
          min_stock_level?: number
          notes?: string | null
          product_id?: string | null
          reorder_point?: number | null
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          barcode?: string | null
          created_at?: string
          food_item_id?: string | null
          id?: string
          last_restocked_at?: string | null
          location?: string | null
          max_stock_level?: number | null
          min_stock_level?: number
          notes?: string | null
          product_id?: string | null
          reorder_point?: number | null
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_food_item_id_fkey"
            columns: ["food_item_id"]
            isOneToOne: false
            referencedRelation: "food_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_audit_log: {
        Row: {
          action: string
          created_at: string | null
          id: string
          inventory_id: string | null
          ip_address: string | null
          metadata: Json | null
          performed_by: string | null
          quantity_after: number | null
          quantity_before: number | null
          reason: string | null
          reference_id: string | null
          reference_type: string | null
          sku_id: string | null
          warehouse_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          inventory_id?: string | null
          ip_address?: string | null
          metadata?: Json | null
          performed_by?: string | null
          quantity_after?: number | null
          quantity_before?: number | null
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          sku_id?: string | null
          warehouse_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          inventory_id?: string | null
          ip_address?: string | null
          metadata?: Json | null
          performed_by?: string | null
          quantity_after?: number | null
          quantity_before?: number | null
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          sku_id?: string | null
          warehouse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_audit_log_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "warehouse_inventory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_log_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_audit_log_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_reservations: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          inventory_id: string
          order_id: string | null
          order_item_id: string | null
          quantity: number
          released_at: string | null
          reserved_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          inventory_id: string
          order_id?: string | null
          order_item_id?: string | null
          quantity: number
          released_at?: string | null
          reserved_at?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          inventory_id?: string
          order_id?: string | null
          order_item_id?: string | null
          quantity?: number
          released_at?: string | null
          reserved_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_reservations_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "warehouse_inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_inquiries: {
        Row: {
          company: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          investment_range: string | null
          message: string | null
          phone: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          investment_range?: string | null
          message?: string | null
          phone?: string | null
          status?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          investment_range?: string | null
          message?: string | null
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      ivs_stage_keys: {
        Row: {
          created_at: string
          id: number
          private_jwk: NonNullable<Json>
          public_key_arn: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          private_jwk: NonNullable<Json>
          public_key_arn: string
        }
        Update: {
          created_at?: string
          id?: number
          private_jwk?: NonNullable<Json>
          public_key_arn?: string
        }
        Relationships: []
      }
      leadership_commissions: {
        Row: {
          amount: number
          commission_type: string
          created_at: string | null
          downline_id: string
          id: string
          level: number
          notes: string | null
          order_id: string | null
          purchase_id: string | null
          sales_amount: number
          upline_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          commission_type?: string
          created_at?: string | null
          downline_id: string
          id?: string
          level: number
          notes?: string | null
          order_id?: string | null
          purchase_id?: string | null
          sales_amount: number
          upline_id: string
        }
        Update: {
          amount?: number
          commission_type?: string
          created_at?: string | null
          downline_id?: string
          id?: string
          level?: number
          notes?: string | null
          order_id?: string | null
          purchase_id?: string | null
          sales_amount?: number
          upline_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leadership_commissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leadership_commissions_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "credit_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_terms: {
        Row: {
          content: string
          created_at: string
          id: string
          is_active: boolean | null
          term_type: string
          title: string
          updated_at: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          term_type: string
          title: string
          updated_at?: string
          version?: number | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          term_type?: string
          title?: string
          updated_at?: string
          version?: number | null
        }
        Relationships: []
      }
      link_tracking: {
        Row: {
          city: string | null
          cmp: string | null
          conversion_type: string | null
          converted: boolean | null
          converted_at: string | null
          country: string | null
          created_at: string
          device_fingerprint: string | null
          expires_at: string
          id: string
          ip_hash: string | null
          link_type: string
          platform: string | null
          referrer_id: string | null
          source_url: string | null
          src: string | null
          target_id: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          cmp?: string | null
          conversion_type?: string | null
          converted?: boolean | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          device_fingerprint?: string | null
          expires_at: string
          id?: string
          ip_hash?: string | null
          link_type: string
          platform?: string | null
          referrer_id?: string | null
          source_url?: string | null
          src?: string | null
          target_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id: string
        }
        Update: {
          city?: string | null
          cmp?: string | null
          conversion_type?: string | null
          converted?: boolean | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          device_fingerprint?: string | null
          expires_at?: string
          id?: string
          ip_hash?: string | null
          link_type?: string
          platform?: string | null
          referrer_id?: string | null
          source_url?: string | null
          src?: string | null
          target_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "link_tracking_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      link_tracking_owners: {
        Row: {
          created_at: string
          tracking_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          tracking_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          tracking_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "link_tracking_owners_tracking_id_fkey"
            columns: ["tracking_id"]
            isOneToOne: true
            referencedRelation: "link_tracking"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_duration_tiers: {
        Row: {
          created_at: string | null
          display_order: number | null
          duration_days: number
          id: string
          is_active: boolean | null
          is_default: boolean | null
          price_diamonds: number
          tier_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          duration_days: number
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          price_diamonds: number
          tier_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          duration_days?: number
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          price_diamonds?: number
          tier_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      listing_feature_definitions: {
        Row: {
          created_at: string | null
          display_order: number | null
          entity_type: string
          feature_label: string
          feature_name: string
          feature_type: string
          icon: string | null
          id: string
          is_active: boolean | null
          options: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          entity_type: string
          feature_label: string
          feature_name: string
          feature_type?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          options?: Json | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          entity_type?: string
          feature_label?: string
          feature_name?: string
          feature_type?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          options?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      listing_features: {
        Row: {
          created_at: string | null
          entity_id: string
          entity_type: string
          feature_definition_id: string
          feature_value: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          entity_id: string
          entity_type: string
          feature_definition_id: string
          feature_value?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          feature_definition_id?: string
          feature_value?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "listing_features_feature_definition_id_fkey"
            columns: ["feature_definition_id"]
            isOneToOne: false
            referencedRelation: "listing_feature_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      live_plans: {
        Row: {
          code: string
          description: string
          extension_credits_per_hour: number
          extension_diamonds_per_hour: number
          extension_price_per_hour: number
          features: NonNullable<Json>
          is_active: boolean
          max_hours: number
          name: string
          price_credits: number
          price_diamonds: number
          price_per_session: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          description?: string
          extension_credits_per_hour?: number
          extension_diamonds_per_hour?: number
          extension_price_per_hour?: number
          features?: NonNullable<Json>
          is_active?: boolean
          max_hours?: number
          name: string
          price_credits?: number
          price_diamonds?: number
          price_per_session?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          description?: string
          extension_credits_per_hour?: number
          extension_diamonds_per_hour?: number
          extension_price_per_hour?: number
          features?: NonNullable<Json>
          is_active?: boolean
          max_hours?: number
          name?: string
          price_credits?: number
          price_diamonds?: number
          price_per_session?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      live_promotion_packages: {
        Row: {
          code: string
          description: string | null
          hours: number
          is_active: boolean
          name: string
          placement: string
          price_cash: number
          price_credits: number
          price_diamonds: number
          priority: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          description?: string | null
          hours?: number
          is_active?: boolean
          name: string
          placement?: string
          price_cash?: number
          price_credits?: number
          price_diamonds?: number
          priority?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          description?: string | null
          hours?: number
          is_active?: boolean
          name?: string
          placement?: string
          price_cash?: number
          price_credits?: number
          price_diamonds?: number
          priority?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      live_selling_access: {
        Row: {
          approved_by: string | null
          is_approved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          is_approved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_by?: string | null
          is_approved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      live_session_passes: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string
          id: string
          paid_at: string | null
          payment_method: string | null
          plan_code: string
          proof_url: string | null
          reference_number: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          stream_id: string | null
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          plan_code: string
          proof_url?: string | null
          reference_number?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          stream_id?: string | null
          used_at?: string | null
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          plan_code?: string
          proof_url?: string | null
          reference_number?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          stream_id?: string | null
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_session_passes_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "live_plans"
            referencedColumns: ["code"]
          },
        ]
      }
      live_stream_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          stream_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          stream_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          stream_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_comments_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_extensions: {
        Row: {
          amount: number
          created_at: string
          hours: number
          id: string
          payment_method: string
          stream_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          hours: number
          id?: string
          payment_method?: string
          stream_id: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          hours?: number
          id?: string
          payment_method?: string
          stream_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_extensions_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_followers: {
        Row: {
          created_at: string
          follower_id: string
          id: string
          streamer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          id?: string
          streamer_id: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          id?: string
          streamer_id?: string
        }
        Relationships: []
      }
      live_stream_gifts: {
        Row: {
          created_at: string
          diamond_amount: number
          gift_type: string
          id: string
          sender_id: string
          stream_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diamond_amount?: number
          gift_type: string
          id?: string
          sender_id: string
          stream_id: string
        }
        Update: {
          created_at?: string
          diamond_amount?: number
          gift_type?: string
          id?: string
          sender_id?: string
          stream_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_gifts_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_ingest: {
        Row: {
          channel_arn: string
          created_at: string
          ingest_server: string
          stream_id: string
          stream_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_arn: string
          created_at?: string
          ingest_server: string
          stream_id: string
          stream_key: string
          user_id: string
        }
        Update: {
          channel_arn?: string
          created_at?: string
          ingest_server?: string
          stream_id?: string
          stream_key?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_ingest_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: true
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_products: {
        Row: {
          basket_number: number | null
          created_at: string
          display_order: number | null
          id: string
          is_featured: boolean | null
          payment_mode: string
          pinned_at: string | null
          product_id: string
          stream_id: string
          streamer_id: string | null
        }
        ComputedFields: never
        Insert: {
          basket_number?: number | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_featured?: boolean | null
          payment_mode?: string
          pinned_at?: string | null
          product_id: string
          stream_id: string
          streamer_id?: string | null
        }
        Update: {
          basket_number?: number | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_featured?: boolean | null
          payment_mode?: string
          pinned_at?: string | null
          product_id?: string
          stream_id?: string
          streamer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_stream_products_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_promotions: {
        Row: {
          amount: number
          created_at: string
          ends_at: string
          id: string
          package_code: string
          payment_method: string
          placement: string
          priority: number
          starts_at: string
          stream_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          ends_at: string
          id?: string
          package_code: string
          payment_method: string
          placement: string
          priority: number
          starts_at?: string
          stream_id: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          ends_at?: string
          id?: string
          package_code?: string
          payment_method?: string
          placement?: string
          priority?: number
          starts_at?: string
          stream_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_promotions_package_code_fkey"
            columns: ["package_code"]
            isOneToOne: false
            referencedRelation: "live_promotion_packages"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "live_stream_promotions_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream_stages: {
        Row: {
          created_at: string
          events_url: string
          stage_arn: string
          stream_id: string
          user_id: string
          whip_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          events_url: string
          stage_arn: string
          stream_id: string
          user_id: string
          whip_url?: string | null
        }
        Update: {
          created_at?: string
          events_url?: string
          stage_arn?: string
          stream_id?: string
          user_id?: string
          whip_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_stream_stages_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: true
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_streams: {
        Row: {
          created_at: string
          description: string | null
          ended_at: string | null
          ends_at: string | null
          extra_hours: number
          id: string
          plan_code: string
          playback_url: string | null
          promo_priority: number
          promo_shop_front: boolean
          promoted_until: string | null
          source: string
          started_at: string | null
          status: string
          stream_key: string
          thumbnail_url: string | null
          title: string
          total_views: number | null
          updated_at: string
          user_id: string
          viewer_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          ended_at?: string | null
          ends_at?: string | null
          extra_hours?: number
          id?: string
          plan_code?: string
          playback_url?: string | null
          promo_priority?: number
          promo_shop_front?: boolean
          promoted_until?: string | null
          source?: string
          started_at?: string | null
          status?: string
          stream_key?: string
          thumbnail_url?: string | null
          title: string
          total_views?: number | null
          updated_at?: string
          user_id: string
          viewer_count?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          ended_at?: string | null
          ends_at?: string | null
          extra_hours?: number
          id?: string
          plan_code?: string
          playback_url?: string | null
          promo_priority?: number
          promo_shop_front?: boolean
          promoted_until?: string | null
          source?: string
          started_at?: string | null
          status?: string
          stream_key?: string
          thumbnail_url?: string | null
          title?: string
          total_views?: number | null
          updated_at?: string
          user_id?: string
          viewer_count?: number | null
        }
        Relationships: []
      }
      marketing_systems: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_enabled: boolean | null
          system_key: string
          system_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_enabled?: boolean | null
          system_key: string
          system_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_enabled?: boolean | null
          system_key?: string
          system_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      marketplace_categories: {
        Row: {
          color: string
          created_at: string
          display_order: number
          icon: string
          id: string
          is_active: boolean
          label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          display_order?: number
          icon?: string
          id: string
          is_active?: boolean
          label: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          display_order?: number
          icon?: string
          id?: string
          is_active?: boolean
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      marketplace_favorites: {
        Row: {
          created_at: string | null
          id: string
          listing_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          listing_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          listing_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_inquiries: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          id: string
          inquirer_id: string
          listing_id: string
          message: string
          preferred_date: string | null
          responded_at: string | null
          seller_response: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          inquirer_id: string
          listing_id: string
          message: string
          preferred_date?: string | null
          responded_at?: string | null
          seller_response?: string | null
          status?: string | null
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          inquirer_id?: string
          listing_id?: string
          message?: string
          preferred_date?: string | null
          responded_at?: string | null
          seller_response?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_inquiries_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_listings: {
        Row: {
          amenities: string[] | null
          area_sqm: number | null
          available_from: string | null
          available_until: string | null
          bathrooms: number | null
          bedrooms: number | null
          boost_diamonds_paid: number | null
          boost_ends_at: string | null
          boost_level: string | null
          boost_starts_at: string | null
          brand: string | null
          category: Database["public"]["Enums"]["marketplace_category"]
          city: string | null
          commission_tier: string | null
          condition: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string | null
          currency: string | null
          description: string | null
          duration_tier_id: string | null
          expires_at: string | null
          featured_until: string | null
          fuel_type: string | null
          id: string
          images: string[] | null
          inquiries_count: number | null
          is_boosted: boolean | null
          is_featured: boolean | null
          is_promotable: boolean | null
          is_sponsored: boolean | null
          latitude: number | null
          listing_fee_paid: boolean | null
          listing_fee_paid_at: string | null
          location: string | null
          longitude: number | null
          max_guests: number | null
          mileage: number | null
          min_stay_nights: number | null
          model: string | null
          price: number
          price_type: string | null
          promotable_at: string | null
          province: string | null
          referrer_id: string | null
          seller_id: string
          specifications: Json | null
          sponsored_until: string | null
          status:
            | Database["public"]["Enums"]["marketplace_listing_status"]
            | null
          thumbnail_url: string | null
          title: string
          transmission: string | null
          updated_at: string | null
          views_count: number | null
          year: number | null
          year_built: number | null
        }
        ComputedFields: never
        Insert: {
          amenities?: string[] | null
          area_sqm?: number | null
          available_from?: string | null
          available_until?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          boost_diamonds_paid?: number | null
          boost_ends_at?: string | null
          boost_level?: string | null
          boost_starts_at?: string | null
          brand?: string | null
          category: Database["public"]["Enums"]["marketplace_category"]
          city?: string | null
          commission_tier?: string | null
          condition?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          duration_tier_id?: string | null
          expires_at?: string | null
          featured_until?: string | null
          fuel_type?: string | null
          id?: string
          images?: string[] | null
          inquiries_count?: number | null
          is_boosted?: boolean | null
          is_featured?: boolean | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          latitude?: number | null
          listing_fee_paid?: boolean | null
          listing_fee_paid_at?: string | null
          location?: string | null
          longitude?: number | null
          max_guests?: number | null
          mileage?: number | null
          min_stay_nights?: number | null
          model?: string | null
          price: number
          price_type?: string | null
          promotable_at?: string | null
          province?: string | null
          referrer_id?: string | null
          seller_id: string
          specifications?: Json | null
          sponsored_until?: string | null
          status?:
            | Database["public"]["Enums"]["marketplace_listing_status"]
            | null
          thumbnail_url?: string | null
          title: string
          transmission?: string | null
          updated_at?: string | null
          views_count?: number | null
          year?: number | null
          year_built?: number | null
        }
        Update: {
          amenities?: string[] | null
          area_sqm?: number | null
          available_from?: string | null
          available_until?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          boost_diamonds_paid?: number | null
          boost_ends_at?: string | null
          boost_level?: string | null
          boost_starts_at?: string | null
          brand?: string | null
          category?: Database["public"]["Enums"]["marketplace_category"]
          city?: string | null
          commission_tier?: string | null
          condition?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          duration_tier_id?: string | null
          expires_at?: string | null
          featured_until?: string | null
          fuel_type?: string | null
          id?: string
          images?: string[] | null
          inquiries_count?: number | null
          is_boosted?: boolean | null
          is_featured?: boolean | null
          is_promotable?: boolean | null
          is_sponsored?: boolean | null
          latitude?: number | null
          listing_fee_paid?: boolean | null
          listing_fee_paid_at?: string | null
          location?: string | null
          longitude?: number | null
          max_guests?: number | null
          mileage?: number | null
          min_stay_nights?: number | null
          model?: string | null
          price?: number
          price_type?: string | null
          promotable_at?: string | null
          province?: string | null
          referrer_id?: string | null
          seller_id?: string
          specifications?: Json | null
          sponsored_until?: string | null
          status?:
            | Database["public"]["Enums"]["marketplace_listing_status"]
            | null
          thumbnail_url?: string | null
          title?: string
          transmission?: string | null
          updated_at?: string | null
          views_count?: number | null
          year?: number | null
          year_built?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_listings_duration_tier_id_fkey"
            columns: ["duration_tier_id"]
            isOneToOne: false
            referencedRelation: "listing_duration_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_settings: {
        Row: {
          created_at: string | null
          id: string
          setting_key: string
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          setting_key: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          setting_key?: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      message_attachments: {
        Row: {
          created_at: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          message_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          message_id: string
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          message_id?: string
        }
        Relationships: []
      }
      message_edit_history: {
        Row: {
          edited_at: string
          edited_by: string
          id: string
          message_id: string
          previous_content: string
        }
        ComputedFields: never
        Insert: {
          edited_at?: string
          edited_by: string
          id?: string
          message_id: string
          previous_content: string
        }
        Update: {
          edited_at?: string
          edited_by?: string
          id?: string
          message_id?: string
          previous_content?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_edit_history_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "group_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: []
      }
      message_read_receipts: {
        Row: {
          id: string
          message_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          message_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_read_receipts_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "group_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      moba_heroes: {
        Row: {
          base_attack: number
          base_defense: number
          base_hp: number
          base_speed: number
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          is_starter: boolean | null
          name: string
          role: string
          skill_1: Json | null
          skill_2: Json | null
          slug: string
          sprite_url: string | null
          ultimate: Json | null
          unlock_cost_diamonds: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_attack?: number
          base_defense?: number
          base_hp?: number
          base_speed?: number
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_starter?: boolean | null
          name: string
          role?: string
          skill_1?: Json | null
          skill_2?: Json | null
          slug: string
          sprite_url?: string | null
          ultimate?: Json | null
          unlock_cost_diamonds?: number | null
          updated_at?: string | null
        }
        Update: {
          base_attack?: number
          base_defense?: number
          base_hp?: number
          base_speed?: number
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_starter?: boolean | null
          name?: string
          role?: string
          skill_1?: Json | null
          skill_2?: Json | null
          slug?: string
          sprite_url?: string | null
          ultimate?: Json | null
          unlock_cost_diamonds?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      moba_level_completions: {
        Row: {
          completed_at: string | null
          diamonds_earned: number | null
          hero_used: string | null
          id: string
          level_id: string
          score: number | null
          stars_earned: number | null
          time_seconds: number | null
          user_id: string
          xp_earned: number | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          diamonds_earned?: number | null
          hero_used?: string | null
          id?: string
          level_id: string
          score?: number | null
          stars_earned?: number | null
          time_seconds?: number | null
          user_id: string
          xp_earned?: number | null
        }
        Update: {
          completed_at?: string | null
          diamonds_earned?: number | null
          hero_used?: string | null
          id?: string
          level_id?: string
          score?: number | null
          stars_earned?: number | null
          time_seconds?: number | null
          user_id?: string
          xp_earned?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "moba_level_completions_hero_used_fkey"
            columns: ["hero_used"]
            isOneToOne: false
            referencedRelation: "moba_heroes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "moba_level_completions_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "moba_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      moba_levels: {
        Row: {
          boss_config: Json | null
          created_at: string | null
          description: string | null
          difficulty: string
          difficulty_multiplier: number | null
          enemy_config: Json | null
          entry_cost_diamonds: number | null
          id: string
          is_active: boolean | null
          level_number: number
          map_config: Json | null
          min_player_level: number | null
          name: string
          reward_diamonds: number | null
          reward_xp: number | null
          story_chapter: string | null
          story_cutscene: Json | null
          time_limit_seconds: number | null
          unlock_ability: string | null
          unlock_hero_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          boss_config?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string
          difficulty_multiplier?: number | null
          enemy_config?: Json | null
          entry_cost_diamonds?: number | null
          id?: string
          is_active?: boolean | null
          level_number: number
          map_config?: Json | null
          min_player_level?: number | null
          name: string
          reward_diamonds?: number | null
          reward_xp?: number | null
          story_chapter?: string | null
          story_cutscene?: Json | null
          time_limit_seconds?: number | null
          unlock_ability?: string | null
          unlock_hero_id?: string | null
          updated_at?: string | null
        }
        Update: {
          boss_config?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string
          difficulty_multiplier?: number | null
          enemy_config?: Json | null
          entry_cost_diamonds?: number | null
          id?: string
          is_active?: boolean | null
          level_number?: number
          map_config?: Json | null
          min_player_level?: number | null
          name?: string
          reward_diamonds?: number | null
          reward_xp?: number | null
          story_chapter?: string | null
          story_cutscene?: Json | null
          time_limit_seconds?: number | null
          unlock_ability?: string | null
          unlock_hero_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "moba_levels_unlock_hero_id_fkey"
            columns: ["unlock_hero_id"]
            isOneToOne: false
            referencedRelation: "moba_heroes"
            referencedColumns: ["id"]
          },
        ]
      }
      moba_player_heroes: {
        Row: {
          hero_id: string
          hero_level: number | null
          hero_xp: number | null
          id: string
          is_favorite: boolean | null
          skin_equipped: string | null
          unlocked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          hero_id: string
          hero_level?: number | null
          hero_xp?: number | null
          id?: string
          is_favorite?: boolean | null
          skin_equipped?: string | null
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          hero_id?: string
          hero_level?: number | null
          hero_xp?: number | null
          id?: string
          is_favorite?: boolean | null
          skin_equipped?: string | null
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "moba_player_heroes_hero_id_fkey"
            columns: ["hero_id"]
            isOneToOne: false
            referencedRelation: "moba_heroes"
            referencedColumns: ["id"]
          },
        ]
      }
      moba_player_progress: {
        Row: {
          created_at: string | null
          current_level: number | null
          highest_level_completed: number | null
          id: string
          play_time_minutes: number | null
          player_level: number | null
          total_games_played: number | null
          total_kills: number | null
          total_wins: number | null
          total_xp: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_level?: number | null
          highest_level_completed?: number | null
          id?: string
          play_time_minutes?: number | null
          player_level?: number | null
          total_games_played?: number | null
          total_kills?: number | null
          total_wins?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_level?: number | null
          highest_level_completed?: number | null
          id?: string
          play_time_minutes?: number | null
          player_level?: number | null
          total_games_played?: number | null
          total_kills?: number | null
          total_wins?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      moba_purchases: {
        Row: {
          affiliate_commission_paid: boolean | null
          diamonds_spent: number
          id: string
          item_id: string | null
          item_type: string
          purchased_at: string | null
          referrer_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          affiliate_commission_paid?: boolean | null
          diamonds_spent: number
          id?: string
          item_id?: string | null
          item_type: string
          purchased_at?: string | null
          referrer_id?: string | null
          user_id: string
        }
        Update: {
          affiliate_commission_paid?: boolean | null
          diamonds_spent?: number
          id?: string
          item_id?: string | null
          item_type?: string
          purchased_at?: string | null
          referrer_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "moba_purchases_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "moba_store_items"
            referencedColumns: ["id"]
          },
        ]
      }
      moba_store_items: {
        Row: {
          created_at: string | null
          description: string | null
          duration_seconds: number | null
          effect_config: Json | null
          icon_url: string | null
          id: string
          is_active: boolean | null
          item_type: string
          name: string
          price_diamonds: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          duration_seconds?: number | null
          effect_config?: Json | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          item_type: string
          name: string
          price_diamonds?: number
        }
        Update: {
          created_at?: string | null
          description?: string | null
          duration_seconds?: number | null
          effect_config?: Json | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          item_type?: string
          name?: string
          price_diamonds?: number
        }
        Relationships: []
      }
      muted_group_users: {
        Row: {
          created_at: string
          group_id: string
          id: string
          muted_by: string
          muted_until: string | null
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          muted_by: string
          muted_until?: string | null
          reason?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          muted_by?: string
          muted_until?: string | null
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "muted_group_users_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_sends: {
        Row: {
          clicked_at: string | null
          id: string
          newsletter_id: string | null
          opened_at: string | null
          sent_at: string | null
          status: string | null
          subscriber_id: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string | null
          id?: string
          newsletter_id?: string | null
          opened_at?: string | null
          sent_at?: string | null
          status?: string | null
          subscriber_id?: string | null
        }
        Update: {
          clicked_at?: string | null
          id?: string
          newsletter_id?: string | null
          opened_at?: string | null
          sent_at?: string | null
          status?: string | null
          subscriber_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_sends_newsletter_id_fkey"
            columns: ["newsletter_id"]
            isOneToOne: false
            referencedRelation: "newsletters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "newsletter_sends_subscriber_id_fkey"
            columns: ["subscriber_id"]
            isOneToOne: false
            referencedRelation: "newsletter_subscribers"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          email: string
          full_name: string | null
          id: string
          is_subscribed: boolean | null
          source: string | null
          subscribed_at: string | null
          unsubscribed_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          full_name?: string | null
          id?: string
          is_subscribed?: boolean | null
          source?: string | null
          subscribed_at?: string | null
          unsubscribed_at?: string | null
          user_id?: string | null
        }
        Update: {
          email?: string
          full_name?: string | null
          id?: string
          is_subscribed?: boolean | null
          source?: string | null
          subscribed_at?: string | null
          unsubscribed_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      newsletters: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          preview_text: string | null
          scheduled_at: string | null
          sent_at: string | null
          status: string | null
          subject: string
          title: string
          total_clicks: number | null
          total_opens: number | null
          total_recipients: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          preview_text?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string | null
          subject: string
          title: string
          total_clicks?: number | null
          total_opens?: number | null
          total_recipients?: number | null
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          preview_text?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string | null
          subject?: string
          title?: string
          total_clicks?: number | null
          total_opens?: number | null
          total_recipients?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          message: string
          order_id: string | null
          read: boolean | null
          reference_id: string | null
          title: string
          type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          order_id?: string | null
          read?: boolean | null
          reference_id?: string | null
          title: string
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          order_id?: string | null
          read?: boolean | null
          reference_id?: string | null
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      order_commissions: {
        Row: {
          commission_amount: number
          created_at: string | null
          gross_amount: number
          id: string
          net_payout: number
          order_id: string
          restaurant_id: string
          vat_amount: number | null
        }
        ComputedFields: never
        Insert: {
          commission_amount: number
          created_at?: string | null
          gross_amount: number
          id?: string
          net_payout: number
          order_id: string
          restaurant_id: string
          vat_amount?: number | null
        }
        Update: {
          commission_amount?: number
          created_at?: string | null
          gross_amount?: number
          id?: string
          net_payout?: number
          order_id?: string
          restaurant_id?: string
          vat_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_commissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "food_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_commissions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          order_id: string
          product_id: string
          quantity: number
          subtotal: number
          unit_price: number
          variant_id: string | null
          variant_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          order_id: string
          product_id: string
          quantity: number
          subtotal: number
          unit_price: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          order_id?: string
          product_id?: string
          quantity?: number
          subtotal?: number
          unit_price?: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          order_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id: string
          status: string
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          commission_hold_until: string | null
          commission_status: string | null
          courier: string | null
          created_at: string | null
          customer_email: string
          customer_name: string
          customer_notes: string | null
          customer_phone: string | null
          delivered_at: string | null
          id: string
          live_stream_id: string | null
          live_streamer_id: string | null
          notes: string | null
          order_number: string
          payment_method: string | null
          preferred_delivery_date: string | null
          product_referrer_id: string | null
          referrer_code: string | null
          return_reason: string | null
          return_requested_at: string | null
          seller_id: string | null
          shipped_at: string | null
          shipping_address: string
          shipping_fee: number | null
          status: string
          total_amount: number
          total_diamond_credits: number | null
          tracking_number: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          commission_hold_until?: string | null
          commission_status?: string | null
          courier?: string | null
          created_at?: string | null
          customer_email: string
          customer_name: string
          customer_notes?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          id?: string
          live_stream_id?: string | null
          live_streamer_id?: string | null
          notes?: string | null
          order_number: string
          payment_method?: string | null
          preferred_delivery_date?: string | null
          product_referrer_id?: string | null
          referrer_code?: string | null
          return_reason?: string | null
          return_requested_at?: string | null
          seller_id?: string | null
          shipped_at?: string | null
          shipping_address: string
          shipping_fee?: number | null
          status?: string
          total_amount: number
          total_diamond_credits?: number | null
          tracking_number?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          commission_hold_until?: string | null
          commission_status?: string | null
          courier?: string | null
          created_at?: string | null
          customer_email?: string
          customer_name?: string
          customer_notes?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          id?: string
          live_stream_id?: string | null
          live_streamer_id?: string | null
          notes?: string | null
          order_number?: string
          payment_method?: string | null
          preferred_delivery_date?: string | null
          product_referrer_id?: string | null
          referrer_code?: string | null
          return_reason?: string | null
          return_requested_at?: string | null
          seller_id?: string | null
          shipped_at?: string | null
          shipping_address?: string
          shipping_fee?: number | null
          status?: string
          total_amount?: number
          total_diamond_credits?: number | null
          tracking_number?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_live_stream_id_fkey"
            columns: ["live_stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      packing_labels: {
        Row: {
          barcode: string
          created_at: string
          id: string
          label_type: string
          order_id: string
          printed_at: string | null
          printed_by: string | null
          qr_code_data: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          barcode: string
          created_at?: string
          id?: string
          label_type?: string
          order_id: string
          printed_at?: string | null
          printed_by?: string | null
          qr_code_data?: string | null
          status?: string
        }
        Update: {
          barcode?: string
          created_at?: string
          id?: string
          label_type?: string
          order_id?: string
          printed_at?: string | null
          printed_by?: string | null
          qr_code_data?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "packing_labels_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page_path: string
          page_title: string | null
          referral_source: string | null
          referral_user_id: string | null
          referrer_url: string | null
          session_id: string | null
          user_agent: string | null
          user_id: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          page_path: string
          page_title?: string | null
          referral_source?: string | null
          referral_user_id?: string | null
          referrer_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          page_path?: string
          page_title?: string | null
          referral_source?: string | null
          referral_user_id?: string | null
          referrer_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      paid_feature_commissions: {
        Row: {
          category: string
          commission_type: string
          description: string | null
          feature_key: string
          is_active: boolean
          label: string
          leadership_pct: number
          referrer_value: number
          stairstep_pct: number
          unilevel_levels: number
          unilevel_pct: number
          updated_at: string
          upline_value: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          commission_type?: string
          description?: string | null
          feature_key: string
          is_active?: boolean
          label: string
          leadership_pct?: number
          referrer_value?: number
          stairstep_pct?: number
          unilevel_levels?: number
          unilevel_pct?: number
          updated_at?: string
          upline_value?: number
        }
        Update: {
          category?: string
          commission_type?: string
          description?: string | null
          feature_key?: string
          is_active?: boolean
          label?: string
          leadership_pct?: number
          referrer_value?: number
          stairstep_pct?: number
          unilevel_levels?: number
          unilevel_pct?: number
          updated_at?: string
          upline_value?: number
        }
        Relationships: []
      }
      payout_accounts: {
        Row: {
          account_name: string
          account_number: string
          account_type: string
          bank_code: string | null
          created_at: string | null
          id: string
          is_default: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          account_type: string
          bank_code?: string | null
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          account_name?: string
          account_number?: string
          account_type?: string
          bank_code?: string | null
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      payout_requests: {
        Row: {
          account_name: string
          account_number: string
          admin_notes: string | null
          amount: number
          bank_name: string | null
          created_at: string | null
          id: string
          payout_method: string
          processed_at: string | null
          processed_by: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          admin_notes?: string | null
          amount: number
          bank_name?: string | null
          created_at?: string | null
          id?: string
          payout_method: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          account_name?: string
          account_number?: string
          admin_notes?: string | null
          amount?: number
          bank_name?: string | null
          created_at?: string | null
          id?: string
          payout_method?: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      platform_fees: {
        Row: {
          applies_to: string
          fee_key: string
          fee_type: string
          fee_value: number
          id: string
          is_active: boolean
          label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applies_to?: string
          fee_key: string
          fee_type?: string
          fee_value?: number
          id?: string
          is_active?: boolean
          label: string
          updated_at?: string
        }
        Update: {
          applies_to?: string
          fee_key?: string
          fee_type?: string
          fee_value?: number
          id?: string
          is_active?: boolean
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      post_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          parent_comment_id: string | null
          post_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          parent_comment_id?: string | null
          post_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          parent_comment_id?: string | null
          post_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_parent_comment_id_fkey"
            columns: ["parent_comment_id"]
            isOneToOne: false
            referencedRelation: "post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reactions: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_shares: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_shares_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_views: {
        Row: {
          id: string
          post_id: string
          user_id: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          post_id: string
          user_id?: string | null
          viewed_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          user_id?: string | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_views_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          comments_count: number | null
          content: string | null
          created_at: string
          id: string
          likes_count: number | null
          media_type: string | null
          media_url: string | null
          shares_count: number | null
          thumbnail_url: string | null
          updated_at: string
          user_id: string
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          comments_count?: number | null
          content?: string | null
          created_at?: string
          id?: string
          likes_count?: number | null
          media_type?: string | null
          media_url?: string | null
          shares_count?: number | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
          views_count?: number | null
        }
        Update: {
          comments_count?: number | null
          content?: string | null
          created_at?: string
          id?: string
          likes_count?: number | null
          media_type?: string | null
          media_url?: string | null
          shares_count?: number | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
          views_count?: number | null
        }
        Relationships: []
      }
      printify_products: {
        Row: {
          admin_markup_percentage: number | null
          blueprint_id: number | null
          created_at: string | null
          id: string
          is_synced: boolean | null
          print_provider_id: number | null
          printify_data: Json | null
          printify_product_id: string
          printify_shop_id: number
          product_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_markup_percentage?: number | null
          blueprint_id?: number | null
          created_at?: string | null
          id?: string
          is_synced?: boolean | null
          print_provider_id?: number | null
          printify_data?: Json | null
          printify_product_id: string
          printify_shop_id: number
          product_id?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_markup_percentage?: number | null
          blueprint_id?: number | null
          created_at?: string | null
          id?: string
          is_synced?: boolean | null
          print_provider_id?: number | null
          printify_data?: Json | null
          printify_product_id?: string
          printify_shop_id?: number
          product_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "printify_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      printify_variants: {
        Row: {
          admin_markup_percentage: number | null
          created_at: string | null
          final_price: number | null
          id: string
          is_enabled: boolean | null
          printify_cost: number
          printify_product_id: string | null
          seller_price: number
          updated_at: string | null
          variant_id: number
          variant_title: string | null
        }
        ComputedFields: never
        Insert: {
          admin_markup_percentage?: number | null
          created_at?: string | null
          final_price?: number | null
          id?: string
          is_enabled?: boolean | null
          printify_cost?: number
          printify_product_id?: string | null
          seller_price?: number
          updated_at?: string | null
          variant_id: number
          variant_title?: string | null
        }
        Update: {
          admin_markup_percentage?: number | null
          created_at?: string | null
          final_price?: number | null
          id?: string
          is_enabled?: boolean | null
          printify_cost?: number
          printify_product_id?: string | null
          seller_price?: number
          updated_at?: string | null
          variant_id?: number
          variant_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "printify_variants_printify_product_id_fkey"
            columns: ["printify_product_id"]
            isOneToOne: false
            referencedRelation: "printify_products"
            referencedColumns: ["id"]
          },
        ]
      }
      private_conversations: {
        Row: {
          created_at: string | null
          id: string
          user1_id: string
          user2_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          user1_id: string
          user2_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          user1_id?: string
          user2_id?: string
        }
        Relationships: []
      }
      private_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string | null
          deleted_at: string | null
          id: string
          parent_message_id: string | null
          read_at: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string | null
          deleted_at?: string | null
          id?: string
          parent_message_id?: string | null
          read_at?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string | null
          deleted_at?: string | null
          id?: string
          parent_message_id?: string | null
          read_at?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "private_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "private_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "private_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      prize_config: {
        Row: {
          created_at: string | null
          credits: number
          description: string | null
          id: string
          is_active: boolean | null
          level: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          credits?: number
          description?: string | null
          id?: string
          is_active?: boolean | null
          level: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          credits?: number
          description?: string | null
          id?: string
          is_active?: boolean | null
          level?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      product_images: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          image_type: string | null
          image_url: string
          is_primary: boolean | null
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_type?: string | null
          image_url: string
          is_primary?: boolean | null
          product_id: string
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_type?: string | null
          image_url?: string
          is_primary?: boolean | null
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_installment_settings: {
        Row: {
          created_at: string | null
          custom_interest_rate: number | null
          custom_terms: number[] | null
          id: string
          is_enabled: boolean | null
          product_id: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          custom_interest_rate?: number | null
          custom_terms?: number[] | null
          id?: string
          is_enabled?: boolean | null
          product_id: string
          provider_id: string
        }
        Update: {
          created_at?: string | null
          custom_interest_rate?: number | null
          custom_terms?: number[] | null
          id?: string
          is_enabled?: boolean | null
          product_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_installment_settings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "installment_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      product_referrals: {
        Row: {
          commission_diamonds: number
          commission_paid: boolean | null
          created_at: string | null
          id: string
          order_id: string | null
          product_id: string
          purchased_at: string | null
          referred_user_id: string | null
          referrer_id: string
        }
        ComputedFields: never
        Insert: {
          commission_diamonds?: number
          commission_paid?: boolean | null
          created_at?: string | null
          id?: string
          order_id?: string | null
          product_id: string
          purchased_at?: string | null
          referred_user_id?: string | null
          referrer_id: string
        }
        Update: {
          commission_diamonds?: number
          commission_paid?: boolean | null
          created_at?: string | null
          id?: string
          order_id?: string | null
          product_id?: string
          purchased_at?: string | null
          referred_user_id?: string | null
          referrer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_referrals_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_referrals_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_reviews: {
        Row: {
          buyer_id: string
          created_at: string | null
          id: string
          media_urls: string[] | null
          order_id: string | null
          product_id: string
          product_rating: number
          review_text: string | null
          seller_id: string | null
          seller_rating: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string | null
          id?: string
          media_urls?: string[] | null
          order_id?: string | null
          product_id: string
          product_rating: number
          review_text?: string | null
          seller_id?: string | null
          seller_rating?: number | null
          updated_at?: string | null
        }
        Update: {
          buyer_id?: string
          created_at?: string | null
          id?: string
          media_urls?: string[] | null
          order_id?: string | null
          product_id?: string
          product_rating?: number
          review_text?: string | null
          seller_id?: string | null
          seller_rating?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_reviews_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string | null
          hex_color: string | null
          id: string
          image_url: string | null
          price_adjustment: number | null
          product_id: string
          sku: string | null
          stock_quantity: number | null
          updated_at: string | null
          variant_type: Database["public"]["Enums"]["product_variant_type"]
          variant_value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hex_color?: string | null
          id?: string
          image_url?: string | null
          price_adjustment?: number | null
          product_id: string
          sku?: string | null
          stock_quantity?: number | null
          updated_at?: string | null
          variant_type: Database["public"]["Enums"]["product_variant_type"]
          variant_value: string
        }
        Update: {
          created_at?: string | null
          hex_color?: string | null
          id?: string
          image_url?: string | null
          price_adjustment?: number | null
          product_id?: string
          sku?: string | null
          stock_quantity?: number | null
          updated_at?: string | null
          variant_type?: Database["public"]["Enums"]["product_variant_type"]
          variant_value?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          admin_markup_percentage: number | null
          admin_net_profit_percentage: number | null
          approval_status: string | null
          base_price: number
          boosted_rating: number | null
          boosted_sales_count: number | null
          bulk_enabled: boolean | null
          bulk_min_quantity: number | null
          bulk_price: number | null
          category_id: string | null
          commission_percentage: number
          commission_tier: string | null
          created_at: string | null
          description: string
          diamond_reward: number | null
          dimensions_cm: string | null
          discount_percentage: number | null
          exclude_from_affiliate: boolean | null
          final_price: number | null
          fixed_markup_amount: number | null
          free_shipping: boolean | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_featured: boolean | null
          is_pod: boolean | null
          is_promotable: boolean | null
          leadership_percentage: number | null
          name: string
          network_commission_enabled: boolean
          preferred_courier: string | null
          promo_active: boolean | null
          promo_price: number | null
          promotable_at: string | null
          rating: number | null
          referral_commission_diamonds: number | null
          review_count: number | null
          seller_id: string | null
          shipping_fee: number | null
          stairstep_percentage: number | null
          stock_quantity: number | null
          updated_at: string | null
          virtual_tryon_enabled: boolean | null
          weight_kg: number | null
          wholesale_price: number | null
        }
        ComputedFields: never
        Insert: {
          admin_markup_percentage?: number | null
          admin_net_profit_percentage?: number | null
          approval_status?: string | null
          base_price: number
          boosted_rating?: number | null
          boosted_sales_count?: number | null
          bulk_enabled?: boolean | null
          bulk_min_quantity?: number | null
          bulk_price?: number | null
          category_id?: string | null
          commission_percentage?: number
          commission_tier?: string | null
          created_at?: string | null
          description: string
          diamond_reward?: number | null
          dimensions_cm?: string | null
          discount_percentage?: number | null
          exclude_from_affiliate?: boolean | null
          final_price?: number | null
          fixed_markup_amount?: number | null
          free_shipping?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          is_pod?: boolean | null
          is_promotable?: boolean | null
          leadership_percentage?: number | null
          name: string
          network_commission_enabled?: boolean
          preferred_courier?: string | null
          promo_active?: boolean | null
          promo_price?: number | null
          promotable_at?: string | null
          rating?: number | null
          referral_commission_diamonds?: number | null
          review_count?: number | null
          seller_id?: string | null
          shipping_fee?: number | null
          stairstep_percentage?: number | null
          stock_quantity?: number | null
          updated_at?: string | null
          virtual_tryon_enabled?: boolean | null
          weight_kg?: number | null
          wholesale_price?: number | null
        }
        Update: {
          admin_markup_percentage?: number | null
          admin_net_profit_percentage?: number | null
          approval_status?: string | null
          base_price?: number
          boosted_rating?: number | null
          boosted_sales_count?: number | null
          bulk_enabled?: boolean | null
          bulk_min_quantity?: number | null
          bulk_price?: number | null
          category_id?: string | null
          commission_percentage?: number
          commission_tier?: string | null
          created_at?: string | null
          description?: string
          diamond_reward?: number | null
          dimensions_cm?: string | null
          discount_percentage?: number | null
          exclude_from_affiliate?: boolean | null
          final_price?: number | null
          fixed_markup_amount?: number | null
          free_shipping?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          is_pod?: boolean | null
          is_promotable?: boolean | null
          leadership_percentage?: number | null
          name?: string
          network_commission_enabled?: boolean
          preferred_courier?: string | null
          promo_active?: boolean | null
          promo_price?: number | null
          promotable_at?: string | null
          rating?: number | null
          referral_commission_diamonds?: number | null
          review_count?: number | null
          seller_id?: string | null
          shipping_fee?: number | null
          stairstep_percentage?: number | null
          stock_quantity?: number | null
          updated_at?: string | null
          virtual_tryon_enabled?: boolean | null
          weight_kg?: number | null
          wholesale_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_type: string | null
          ai_features_unlocked: boolean | null
          avatar_url: string | null
          bio: string | null
          birthday: string | null
          block_reason: string | null
          blocked_at: string | null
          blocked_by: string | null
          chat_response_count: number | null
          chat_response_rating: number | null
          country: string | null
          cover_url: string | null
          created_at: string
          credits: number
          currency: string
          currency_symbol: string
          diamonds: number | null
          email: string | null
          engagement_rate: number | null
          followers_count: number | null
          following_count: number | null
          full_name: string | null
          id: string
          is_admin: boolean | null
          is_blocked: boolean | null
          is_chat_enabled: boolean | null
          is_creator: boolean | null
          is_on_hold: boolean | null
          is_paid_affiliate: boolean | null
          is_seller: boolean | null
          is_verified: boolean | null
          is_verified_rider: boolean | null
          is_verified_seller: boolean | null
          is_verified_user: boolean | null
          location: string | null
          marketplace_activated: boolean | null
          phone_number: string | null
          referral_code: string
          referred_by: string | null
          seller_category: string | null
          seller_default_fixed_markup: number | null
          seller_default_markup_percentage: number | null
          seller_rating: number | null
          seller_referrer_id: string | null
          seller_registered_at: string | null
          total_reviews: number | null
          total_views: number | null
          trust_score: number | null
          updated_at: string
          username: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          ai_features_unlocked?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          block_reason?: string | null
          blocked_at?: string | null
          blocked_by?: string | null
          chat_response_count?: number | null
          chat_response_rating?: number | null
          country?: string | null
          cover_url?: string | null
          created_at?: string
          credits?: number
          currency?: string
          currency_symbol?: string
          diamonds?: number | null
          email?: string | null
          engagement_rate?: number | null
          followers_count?: number | null
          following_count?: number | null
          full_name?: string | null
          id: string
          is_admin?: boolean | null
          is_blocked?: boolean | null
          is_chat_enabled?: boolean | null
          is_creator?: boolean | null
          is_on_hold?: boolean | null
          is_paid_affiliate?: boolean | null
          is_seller?: boolean | null
          is_verified?: boolean | null
          is_verified_rider?: boolean | null
          is_verified_seller?: boolean | null
          is_verified_user?: boolean | null
          location?: string | null
          marketplace_activated?: boolean | null
          phone_number?: string | null
          referral_code: string
          referred_by?: string | null
          seller_category?: string | null
          seller_default_fixed_markup?: number | null
          seller_default_markup_percentage?: number | null
          seller_rating?: number | null
          seller_referrer_id?: string | null
          seller_registered_at?: string | null
          total_reviews?: number | null
          total_views?: number | null
          trust_score?: number | null
          updated_at?: string
          username?: string | null
          website?: string | null
        }
        Update: {
          account_type?: string | null
          ai_features_unlocked?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          block_reason?: string | null
          blocked_at?: string | null
          blocked_by?: string | null
          chat_response_count?: number | null
          chat_response_rating?: number | null
          country?: string | null
          cover_url?: string | null
          created_at?: string
          credits?: number
          currency?: string
          currency_symbol?: string
          diamonds?: number | null
          email?: string | null
          engagement_rate?: number | null
          followers_count?: number | null
          following_count?: number | null
          full_name?: string | null
          id?: string
          is_admin?: boolean | null
          is_blocked?: boolean | null
          is_chat_enabled?: boolean | null
          is_creator?: boolean | null
          is_on_hold?: boolean | null
          is_paid_affiliate?: boolean | null
          is_seller?: boolean | null
          is_verified?: boolean | null
          is_verified_rider?: boolean | null
          is_verified_seller?: boolean | null
          is_verified_user?: boolean | null
          location?: string | null
          marketplace_activated?: boolean | null
          phone_number?: string | null
          referral_code?: string
          referred_by?: string | null
          seller_category?: string | null
          seller_default_fixed_markup?: number | null
          seller_default_markup_percentage?: number | null
          seller_rating?: number | null
          seller_referrer_id?: string | null
          seller_registered_at?: string | null
          total_reviews?: number | null
          total_views?: number | null
          trust_score?: number | null
          updated_at?: string
          username?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_seller_referrer_id_fkey"
            columns: ["seller_referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      promotional_ads: {
        Row: {
          created_at: string
          created_by: string | null
          cta_text: string | null
          description: string | null
          display_order: number | null
          id: string
          is_published: boolean | null
          media_type: string
          media_url: string
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_published?: boolean | null
          media_type?: string
          media_url: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_published?: boolean | null
          media_type?: string
          media_url?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      provider_conversations: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          last_message_at: string | null
          provider_id: string
          provider_type: string
          reference_id: string | null
          reference_title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          last_message_at?: string | null
          provider_id: string
          provider_type: string
          reference_id?: string | null
          reference_title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          last_message_at?: string | null
          provider_id?: string
          provider_type?: string
          reference_id?: string | null
          reference_title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      provider_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "provider_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_notification_settings: {
        Row: {
          created_at: string | null
          fake_ai_packages: string[] | null
          fake_product_names: string[] | null
          id: string
          is_enabled: boolean | null
          notifications_per_cycle: number | null
          pause_duration_seconds: number | null
          show_fake_notifications: boolean | null
          show_interval_seconds: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fake_ai_packages?: string[] | null
          fake_product_names?: string[] | null
          id?: string
          is_enabled?: boolean | null
          notifications_per_cycle?: number | null
          pause_duration_seconds?: number | null
          show_fake_notifications?: boolean | null
          show_interval_seconds?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          fake_ai_packages?: string[] | null
          fake_product_names?: string[] | null
          id?: string
          is_enabled?: boolean | null
          notifications_per_cycle?: number | null
          pause_duration_seconds?: number | null
          show_fake_notifications?: boolean | null
          show_interval_seconds?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      purchase_order_items: {
        Row: {
          created_at: string | null
          expiry_date: string | null
          id: string
          lot_number: string | null
          notes: string | null
          po_id: string
          quantity_ordered: number
          quantity_received: number | null
          sku_id: string
          total_cost: number | null
          unit_cost: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          lot_number?: string | null
          notes?: string | null
          po_id: string
          quantity_ordered: number
          quantity_received?: number | null
          sku_id: string
          total_cost?: number | null
          unit_cost?: number | null
        }
        Update: {
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          lot_number?: string | null
          notes?: string | null
          po_id?: string
          quantity_ordered?: number
          quantity_received?: number | null
          sku_id?: string
          total_cost?: number | null
          unit_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          asn_number: string | null
          created_at: string | null
          created_by: string | null
          expected_date: string | null
          id: string
          invoice_url: string | null
          notes: string | null
          po_number: string
          received_date: string | null
          status: Database["public"]["Enums"]["po_status"] | null
          supplier_id: string
          total_amount: number | null
          updated_at: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          asn_number?: string | null
          created_at?: string | null
          created_by?: string | null
          expected_date?: string | null
          id?: string
          invoice_url?: string | null
          notes?: string | null
          po_number: string
          received_date?: string | null
          status?: Database["public"]["Enums"]["po_status"] | null
          supplier_id: string
          total_amount?: number | null
          updated_at?: string | null
          warehouse_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          asn_number?: string | null
          created_at?: string | null
          created_by?: string | null
          expected_date?: string | null
          id?: string
          invoice_url?: string | null
          notes?: string | null
          po_number?: string
          received_date?: string | null
          status?: Database["public"]["Enums"]["po_status"] | null
          supplier_id?: string
          total_amount?: number | null
          updated_at?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string | null
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string | null
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          category_id: string | null
          correct_answer: number
          created_at: string | null
          difficulty: number | null
          id: string
          is_active: boolean | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          question: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          correct_answer: number
          created_at?: string | null
          difficulty?: number | null
          id?: string
          is_active?: boolean | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          question: string
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          correct_answer?: number
          created_at?: string | null
          difficulty?: number | null
          id?: string
          is_active?: boolean | null
          option_a?: string
          option_b?: string
          option_c?: string
          option_d?: string
          question?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "game_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referred_id: string
          referrer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referred_id: string
          referrer_id: string
        }
        Update: {
          created_at?: string
          id?: string
          referred_id?: string
          referrer_id?: string
        }
        Relationships: []
      }
      reservation_slots: {
        Row: {
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean | null
          max_capacity: number | null
          slot_duration_minutes: number | null
          start_time: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean | null
          max_capacity?: number | null
          slot_duration_minutes?: number | null
          start_time: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean | null
          max_capacity?: number | null
          slot_duration_minutes?: number | null
          start_time?: string
          vendor_id?: string
        }
        Relationships: []
      }
      restaurant_commissions: {
        Row: {
          commission_type: string | null
          commission_value: number | null
          created_at: string | null
          id: string
          is_active: boolean | null
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          commission_type?: string | null
          commission_value?: number | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          restaurant_id: string
        }
        Update: {
          commission_type?: string | null
          commission_value?: number | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_commissions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_payouts: {
        Row: {
          account_name: string | null
          account_number: string | null
          amount: number
          bank_name: string | null
          created_at: string | null
          id: string
          payout_method: string | null
          processed_at: string | null
          reference_number: string | null
          restaurant_id: string
          scheduled_date: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          account_name?: string | null
          account_number?: string | null
          amount: number
          bank_name?: string | null
          created_at?: string | null
          id?: string
          payout_method?: string | null
          processed_at?: string | null
          reference_number?: string | null
          restaurant_id: string
          scheduled_date?: string | null
          status?: string | null
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          amount?: number
          bank_name?: string | null
          created_at?: string | null
          id?: string
          payout_method?: string | null
          processed_at?: string | null
          reference_number?: string | null
          restaurant_id?: string
          scheduled_date?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_payouts_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_reservations: {
        Row: {
          arrived_at: string | null
          booked_hours: number | null
          completed_at: string | null
          confirmed_at: string | null
          created_at: string
          customer_email: string | null
          customer_id: string | null
          customer_name: string
          customer_phone: string
          expected_end_time: string | null
          extension_fee_total: number | null
          id: string
          party_size: number
          reservation_date: string
          reservation_time: string
          special_requests: string | null
          status: string | null
          table_number: string | null
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          arrived_at?: string | null
          booked_hours?: number | null
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          customer_email?: string | null
          customer_id?: string | null
          customer_name: string
          customer_phone: string
          expected_end_time?: string | null
          extension_fee_total?: number | null
          id?: string
          party_size?: number
          reservation_date: string
          reservation_time: string
          special_requests?: string | null
          status?: string | null
          table_number?: string | null
          updated_at?: string
          vendor_id: string
        }
        Update: {
          arrived_at?: string | null
          booked_hours?: number | null
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          customer_email?: string | null
          customer_id?: string | null
          customer_name?: string
          customer_phone?: string
          expected_end_time?: string | null
          extension_fee_total?: number | null
          id?: string
          party_size?: number
          reservation_date?: string
          reservation_time?: string
          special_requests?: string | null
          status?: string | null
          table_number?: string | null
          updated_at?: string
          vendor_id?: string
        }
        Relationships: []
      }
      restaurant_tables: {
        Row: {
          created_at: string | null
          current_reservation_id: string | null
          description: string | null
          expected_vacant_at: string | null
          id: string
          is_available: boolean | null
          occupied_since: string | null
          seats: number | null
          table_number: number
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_reservation_id?: string | null
          description?: string | null
          expected_vacant_at?: string | null
          id?: string
          is_available?: boolean | null
          occupied_since?: string | null
          seats?: number | null
          table_number: number
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          current_reservation_id?: string | null
          description?: string | null
          expected_vacant_at?: string | null
          id?: string
          is_available?: boolean | null
          occupied_since?: string | null
          seats?: number | null
          table_number?: number
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_tables_current_reservation_id_fkey"
            columns: ["current_reservation_id"]
            isOneToOne: false
            referencedRelation: "restaurant_reservations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "restaurant_tables_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_wallets: {
        Row: {
          balance: number | null
          id: string
          pending_payout: number | null
          restaurant_id: string
          total_commission_paid: number | null
          total_earnings: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          id?: string
          pending_payout?: number | null
          restaurant_id: string
          total_commission_paid?: number | null
          total_earnings?: number | null
          updated_at?: string | null
        }
        Update: {
          balance?: number | null
          id?: string
          pending_payout?: number | null
          restaurant_id?: string
          total_commission_paid?: number | null
          total_earnings?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_wallets_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "food_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      retailer_promotional_links: {
        Row: {
          click_count: number | null
          conversion_count: number | null
          created_at: string
          full_link: string
          id: string
          is_active: boolean | null
          link_code: string
          platform: string
          retailer_id: string
          supplier_product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          click_count?: number | null
          conversion_count?: number | null
          created_at?: string
          full_link: string
          id?: string
          is_active?: boolean | null
          link_code: string
          platform: string
          retailer_id: string
          supplier_product_id: string
          updated_at?: string
        }
        Update: {
          click_count?: number | null
          conversion_count?: number | null
          created_at?: string
          full_link?: string
          id?: string
          is_active?: boolean | null
          link_code?: string
          platform?: string
          retailer_id?: string
          supplier_product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retailer_promotional_links_supplier_product_id_fkey"
            columns: ["supplier_product_id"]
            isOneToOne: false
            referencedRelation: "supplier_products"
            referencedColumns: ["id"]
          },
        ]
      }
      retailer_stock_limits: {
        Row: {
          can_promote_socials: boolean | null
          commission_percentage: number
          created_at: string
          id: string
          max_products: number
          max_stock_per_product: number
          step_name: string
          step_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_promote_socials?: boolean | null
          commission_percentage?: number
          created_at?: string
          id?: string
          max_products?: number
          max_stock_per_product?: number
          step_name: string
          step_number: number
          updated_at?: string
        }
        Update: {
          can_promote_socials?: boolean | null
          commission_percentage?: number
          created_at?: string
          id?: string
          max_products?: number
          max_stock_per_product?: number
          step_name?: string
          step_number?: number
          updated_at?: string
        }
        Relationships: []
      }
      retailer_supplier_access: {
        Row: {
          created_at: string
          current_stock_allocated: number
          id: string
          is_active: boolean | null
          max_stock_allowed: number
          promotional_link: string | null
          retailer_id: string
          supplier_product_id: string
          total_commission_earned: number | null
          total_sales: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_stock_allocated?: number
          id?: string
          is_active?: boolean | null
          max_stock_allowed?: number
          promotional_link?: string | null
          retailer_id: string
          supplier_product_id: string
          total_commission_earned?: number | null
          total_sales?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_stock_allocated?: number
          id?: string
          is_active?: boolean | null
          max_stock_allowed?: number
          promotional_link?: string | null
          retailer_id?: string
          supplier_product_id?: string
          total_commission_earned?: number | null
          total_sales?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retailer_supplier_access_supplier_product_id_fkey"
            columns: ["supplier_product_id"]
            isOneToOne: false
            referencedRelation: "supplier_products"
            referencedColumns: ["id"]
          },
        ]
      }
      retailer_supplier_commissions: {
        Row: {
          commission_amount: number
          commission_percentage: number
          created_at: string
          customer_id: string | null
          id: string
          order_id: string | null
          paid_at: string | null
          retailer_id: string
          sale_amount: number
          social_platform: string | null
          source: string | null
          status: string | null
          supplier_product_id: string
        }
        ComputedFields: never
        Insert: {
          commission_amount: number
          commission_percentage: number
          created_at?: string
          customer_id?: string | null
          id?: string
          order_id?: string | null
          paid_at?: string | null
          retailer_id: string
          sale_amount: number
          social_platform?: string | null
          source?: string | null
          status?: string | null
          supplier_product_id: string
        }
        Update: {
          commission_amount?: number
          commission_percentage?: number
          created_at?: string
          customer_id?: string | null
          id?: string
          order_id?: string | null
          paid_at?: string | null
          retailer_id?: string
          sale_amount?: number
          social_platform?: string | null
          source?: string | null
          status?: string | null
          supplier_product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "retailer_supplier_commissions_supplier_product_id_fkey"
            columns: ["supplier_product_id"]
            isOneToOne: false
            referencedRelation: "supplier_products"
            referencedColumns: ["id"]
          },
        ]
      }
      retargeting_segments: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          lookback_days: number | null
          priority_boost: number | null
          rules: NonNullable<Json>
          segment_key: string
          segment_name: string
          updated_at: string | null
          user_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          lookback_days?: number | null
          priority_boost?: number | null
          rules: NonNullable<Json>
          segment_key: string
          segment_name: string
          updated_at?: string | null
          user_count?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          lookback_days?: number | null
          priority_boost?: number | null
          rules?: NonNullable<Json>
          segment_key?: string
          segment_name?: string
          updated_at?: string | null
          user_count?: number | null
        }
        Relationships: []
      }
      seller_custom_ads: {
        Row: {
          admin_notes: string | null
          ai_credits_paid: number | null
          budget_type: string | null
          clicks: number | null
          created_at: string | null
          current_impressions: number | null
          custom_daily_budget: number | null
          custom_duration_days: number | null
          description: string | null
          diamonds_paid: number
          end_date: string | null
          id: string
          image_url: string | null
          link_entity_id: string | null
          link_type: string
          link_url: string | null
          max_impressions: number | null
          payment_method: string | null
          placement_id: string | null
          pricing_tier_id: string | null
          request_id: string | null
          seller_id: string
          start_date: string | null
          status: string | null
          target_age_max: number | null
          target_age_min: number | null
          target_gender: string | null
          target_interests: string[] | null
          target_locations: string[] | null
          title: string
          total_budget: number | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          ai_credits_paid?: number | null
          budget_type?: string | null
          clicks?: number | null
          created_at?: string | null
          current_impressions?: number | null
          custom_daily_budget?: number | null
          custom_duration_days?: number | null
          description?: string | null
          diamonds_paid?: number
          end_date?: string | null
          id?: string
          image_url?: string | null
          link_entity_id?: string | null
          link_type?: string
          link_url?: string | null
          max_impressions?: number | null
          payment_method?: string | null
          placement_id?: string | null
          pricing_tier_id?: string | null
          request_id?: string | null
          seller_id: string
          start_date?: string | null
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          title: string
          total_budget?: number | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          admin_notes?: string | null
          ai_credits_paid?: number | null
          budget_type?: string | null
          clicks?: number | null
          created_at?: string | null
          current_impressions?: number | null
          custom_daily_budget?: number | null
          custom_duration_days?: number | null
          description?: string | null
          diamonds_paid?: number
          end_date?: string | null
          id?: string
          image_url?: string | null
          link_entity_id?: string | null
          link_type?: string
          link_url?: string | null
          max_impressions?: number | null
          payment_method?: string | null
          placement_id?: string | null
          pricing_tier_id?: string | null
          request_id?: string | null
          seller_id?: string
          start_date?: string | null
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          title?: string
          total_budget?: number | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seller_custom_ads_placement_id_fkey"
            columns: ["placement_id"]
            isOneToOne: false
            referencedRelation: "slider_ad_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seller_custom_ads_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "ad_pricing_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seller_custom_ads_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "ad_spend_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_pending_earnings: {
        Row: {
          amount: number
          created_at: string
          id: string
          order_id: string
          release_at: string
          released_at: string | null
          seller_id: string
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          order_id: string
          release_at?: string
          released_at?: string | null
          seller_id: string
          source?: string
          status?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          order_id?: string
          release_at?: string
          released_at?: string | null
          seller_id?: string
          source?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "seller_pending_earnings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_referrer_commissions: {
        Row: {
          admin_markup_percent: number
          category: string
          commission_percent: number
          created_at: string
          id: string
          is_active: boolean | null
          leadership_percent: number
          stairstep_percent: number
          unilevel_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_markup_percent?: number
          category: string
          commission_percent?: number
          created_at?: string
          id?: string
          is_active?: boolean | null
          leadership_percent?: number
          stairstep_percent?: number
          unilevel_percent?: number
          updated_at?: string
        }
        Update: {
          admin_markup_percent?: number
          category?: string
          commission_percent?: number
          created_at?: string
          id?: string
          is_active?: boolean | null
          leadership_percent?: number
          stairstep_percent?: number
          unilevel_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      seller_referrer_earnings: {
        Row: {
          admin_markup_amount: number
          admin_net_profit: number
          created_at: string
          hold_reason: string | null
          hold_status: string | null
          hold_until: string | null
          id: string
          leadership_amount: number
          order_id: string | null
          processed_at: string | null
          referrer_commission: number
          referrer_id: string
          released_at: string | null
          sale_amount: number
          seller_id: string
          source_category: string
          stairstep_amount: number
          status: string | null
          unilevel_amount: number
        }
        ComputedFields: never
        Insert: {
          admin_markup_amount?: number
          admin_net_profit?: number
          created_at?: string
          hold_reason?: string | null
          hold_status?: string | null
          hold_until?: string | null
          id?: string
          leadership_amount?: number
          order_id?: string | null
          processed_at?: string | null
          referrer_commission: number
          referrer_id: string
          released_at?: string | null
          sale_amount: number
          seller_id: string
          source_category: string
          stairstep_amount?: number
          status?: string | null
          unilevel_amount?: number
        }
        Update: {
          admin_markup_amount?: number
          admin_net_profit?: number
          created_at?: string
          hold_reason?: string | null
          hold_status?: string | null
          hold_until?: string | null
          id?: string
          leadership_amount?: number
          order_id?: string | null
          processed_at?: string | null
          referrer_commission?: number
          referrer_id?: string
          released_at?: string | null
          sale_amount?: number
          seller_id?: string
          source_category?: string
          stairstep_amount?: number
          status?: string | null
          unilevel_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "seller_referrer_earnings_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seller_referrer_earnings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_slider_ads: {
        Row: {
          admin_notes: string | null
          clicks: number | null
          created_at: string | null
          description: string | null
          diamonds_paid: number
          end_date: string
          id: string
          image_url: string | null
          impressions: number | null
          link_entity_id: string | null
          link_type: string | null
          link_url: string | null
          max_impressions: number | null
          placement_id: string
          pricing_tier_id: string | null
          revenue_distributed: boolean | null
          seller_id: string
          start_date: string
          status: string | null
          target_age_max: number | null
          target_age_min: number | null
          target_gender: string | null
          target_interests: string[] | null
          target_locations: string[] | null
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          clicks?: number | null
          created_at?: string | null
          description?: string | null
          diamonds_paid?: number
          end_date: string
          id?: string
          image_url?: string | null
          impressions?: number | null
          link_entity_id?: string | null
          link_type?: string | null
          link_url?: string | null
          max_impressions?: number | null
          placement_id: string
          pricing_tier_id?: string | null
          revenue_distributed?: boolean | null
          seller_id: string
          start_date: string
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          admin_notes?: string | null
          clicks?: number | null
          created_at?: string | null
          description?: string | null
          diamonds_paid?: number
          end_date?: string
          id?: string
          image_url?: string | null
          impressions?: number | null
          link_entity_id?: string | null
          link_type?: string | null
          link_url?: string | null
          max_impressions?: number | null
          placement_id?: string
          pricing_tier_id?: string | null
          revenue_distributed?: boolean | null
          seller_id?: string
          start_date?: string
          status?: string | null
          target_age_max?: number | null
          target_age_min?: number | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_locations?: string[] | null
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seller_slider_ads_placement_id_fkey"
            columns: ["placement_id"]
            isOneToOne: false
            referencedRelation: "slider_ad_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seller_slider_ads_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "ad_pricing_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_verification_requests: {
        Row: {
          admin_notes: string | null
          created_at: string | null
          id: string
          processed_at: string | null
          processed_by: string | null
          requested_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string | null
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          requested_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string | null
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          requested_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seller_verification_requests_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seller_verification_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      service_blockout_dates: {
        Row: {
          blockout_date: string
          created_at: string
          id: string
          provider_id: string
          reason: string | null
          service_id: string | null
        }
        ComputedFields: never
        Insert: {
          blockout_date: string
          created_at?: string
          id?: string
          provider_id: string
          reason?: string | null
          service_id?: string | null
        }
        Update: {
          blockout_date?: string
          created_at?: string
          id?: string
          provider_id?: string
          reason?: string | null
          service_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_blockout_dates_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_blockout_dates_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_bookings: {
        Row: {
          booking_date: string
          booking_type: string | null
          check_in_date: string | null
          check_out_date: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          customer_id: string
          downpayment_amount: number | null
          downpayment_paid_at: string | null
          end_time: string | null
          full_payment_amount: number | null
          full_payment_paid_at: string | null
          guest_names: Json | null
          id: string
          notes: string | null
          number_of_guests: number | null
          pax_names: string[] | null
          payment_method: string | null
          payment_reference: string | null
          payment_status: string | null
          provider_id: string
          referrer_id: string | null
          room_type: string | null
          service_id: string
          special_requests: string | null
          start_time: string
          status: string | null
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_date: string
          booking_type?: string | null
          check_in_date?: string | null
          check_out_date?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id: string
          downpayment_amount?: number | null
          downpayment_paid_at?: string | null
          end_time?: string | null
          full_payment_amount?: number | null
          full_payment_paid_at?: string | null
          guest_names?: Json | null
          id?: string
          notes?: string | null
          number_of_guests?: number | null
          pax_names?: string[] | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: string | null
          provider_id: string
          referrer_id?: string | null
          room_type?: string | null
          service_id: string
          special_requests?: string | null
          start_time: string
          status?: string | null
          total_amount?: number
          updated_at?: string
        }
        Update: {
          booking_date?: string
          booking_type?: string | null
          check_in_date?: string | null
          check_out_date?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_id?: string
          downpayment_amount?: number | null
          downpayment_paid_at?: string | null
          end_time?: string | null
          full_payment_amount?: number | null
          full_payment_paid_at?: string | null
          guest_names?: Json | null
          id?: string
          notes?: string | null
          number_of_guests?: number | null
          pax_names?: string[] | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: string | null
          provider_id?: string
          referrer_id?: string | null
          room_type?: string | null
          service_id?: string
          special_requests?: string | null
          start_time?: string
          status?: string | null
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_bookings_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_bookings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_bookings_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_categories: {
        Row: {
          category_type: string | null
          created_at: string
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        ComputedFields: never
        Insert: {
          category_type?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          category_type?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      service_category_fields: {
        Row: {
          category_id: string | null
          created_at: string
          display_order: number | null
          field_label: string
          field_name: string
          field_options: Json | null
          field_type: string
          help_text: string | null
          id: string
          is_required: boolean | null
          placeholder: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          display_order?: number | null
          field_label: string
          field_name: string
          field_options?: Json | null
          field_type?: string
          help_text?: string | null
          id?: string
          is_required?: boolean | null
          placeholder?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          display_order?: number | null
          field_label?: string
          field_name?: string
          field_options?: Json | null
          field_type?: string
          help_text?: string | null
          id?: string
          is_required?: boolean | null
          placeholder?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_category_fields_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          accommodations: Json | null
          activities: Json | null
          admin_diamond_override: number | null
          admin_notes: string | null
          admin_price_override: number | null
          admin_referral_diamond_override: number | null
          amenities: string[] | null
          approval_status: string | null
          area_sqm: number | null
          bathrooms: number | null
          bedrooms: number | null
          category: string | null
          check_in_time: string | null
          check_out_time: string | null
          city: string | null
          created_at: string
          custom_data: Json | null
          description: string | null
          destinations: Json | null
          diamond_reward: number | null
          duration_minutes: number | null
          exclusions: Json | null
          gallery_images: Json | null
          house_rules: string | null
          id: string
          image_url: string | null
          inclusions: Json | null
          is_active: boolean | null
          latitude: number | null
          location_address: string | null
          longitude: number | null
          max_guests: number | null
          max_guests_rental: number | null
          meeting_point: string | null
          min_guests: number | null
          min_stay_nights: number | null
          price: number
          price_type: string | null
          provider_id: string
          province: string | null
          referral_commission_diamonds: number | null
          service_radius_km: number | null
          title: string
          updated_at: string
          vendor_price: number | null
        }
        ComputedFields: never
        Insert: {
          accommodations?: Json | null
          activities?: Json | null
          admin_diamond_override?: number | null
          admin_notes?: string | null
          admin_price_override?: number | null
          admin_referral_diamond_override?: number | null
          amenities?: string[] | null
          approval_status?: string | null
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          category?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          city?: string | null
          created_at?: string
          custom_data?: Json | null
          description?: string | null
          destinations?: Json | null
          diamond_reward?: number | null
          duration_minutes?: number | null
          exclusions?: Json | null
          gallery_images?: Json | null
          house_rules?: string | null
          id?: string
          image_url?: string | null
          inclusions?: Json | null
          is_active?: boolean | null
          latitude?: number | null
          location_address?: string | null
          longitude?: number | null
          max_guests?: number | null
          max_guests_rental?: number | null
          meeting_point?: string | null
          min_guests?: number | null
          min_stay_nights?: number | null
          price?: number
          price_type?: string | null
          provider_id: string
          province?: string | null
          referral_commission_diamonds?: number | null
          service_radius_km?: number | null
          title: string
          updated_at?: string
          vendor_price?: number | null
        }
        Update: {
          accommodations?: Json | null
          activities?: Json | null
          admin_diamond_override?: number | null
          admin_notes?: string | null
          admin_price_override?: number | null
          admin_referral_diamond_override?: number | null
          amenities?: string[] | null
          approval_status?: string | null
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          category?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          city?: string | null
          created_at?: string
          custom_data?: Json | null
          description?: string | null
          destinations?: Json | null
          diamond_reward?: number | null
          duration_minutes?: number | null
          exclusions?: Json | null
          gallery_images?: Json | null
          house_rules?: string | null
          id?: string
          image_url?: string | null
          inclusions?: Json | null
          is_active?: boolean | null
          latitude?: number | null
          location_address?: string | null
          longitude?: number | null
          max_guests?: number | null
          max_guests_rental?: number | null
          meeting_point?: string | null
          min_guests?: number | null
          min_stay_nights?: number | null
          price?: number
          price_type?: string | null
          provider_id?: string
          province?: string | null
          referral_commission_diamonds?: number | null
          service_radius_km?: number | null
          title?: string
          updated_at?: string
          vendor_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "services_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shareholder_payouts: {
        Row: {
          created_at: string | null
          id: string
          net_profit_amount: number
          notes: string | null
          payout_amount: number
          payout_period: string | null
          processed_at: string | null
          processed_by: string | null
          shareholder_id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          net_profit_amount: number
          notes?: string | null
          payout_amount: number
          payout_period?: string | null
          processed_at?: string | null
          processed_by?: string | null
          shareholder_id: string
          status?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          net_profit_amount?: number
          notes?: string | null
          payout_amount?: number
          payout_period?: string | null
          processed_at?: string | null
          processed_by?: string | null
          shareholder_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shareholder_payouts_shareholder_id_fkey"
            columns: ["shareholder_id"]
            isOneToOne: false
            referencedRelation: "shareholders"
            referencedColumns: ["id"]
          },
        ]
      }
      shareholder_registration_tokens: {
        Row: {
          created_at: string | null
          created_by: string
          expires_at: string | null
          id: string
          is_active: boolean | null
          max_uses: number | null
          token: string
          uses_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by: string
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          token?: string
          uses_count?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          token?: string
          uses_count?: number | null
        }
        Relationships: []
      }
      shareholders: {
        Row: {
          admin_signed_document_url: string | null
          approved_at: string | null
          approved_by: string | null
          authenticated_document_url: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          investment_amount: number
          notes: string | null
          payment_method: string | null
          payment_proof_url: string | null
          payment_reference: string | null
          pending_payout: number | null
          phone: string | null
          share_percentage: number
          status: string | null
          total_earnings: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_signed_document_url?: string | null
          approved_at?: string | null
          approved_by?: string | null
          authenticated_document_url?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id?: string
          investment_amount?: number
          notes?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          pending_payout?: number | null
          phone?: string | null
          share_percentage?: number
          status?: string | null
          total_earnings?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_signed_document_url?: string | null
          approved_at?: string | null
          approved_by?: string | null
          authenticated_document_url?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          investment_amount?: number
          notes?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          pending_payout?: number | null
          phone?: string | null
          share_percentage?: number
          status?: string | null
          total_earnings?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      shipping_zones: {
        Row: {
          base_rate: number
          created_at: string | null
          free_shipping_threshold: number | null
          id: string
          is_active: boolean | null
          name: string
          per_kg_rate: number
          regions: string[]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_rate?: number
          created_at?: string | null
          free_shipping_threshold?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          per_kg_rate?: number
          regions: string[]
          updated_at?: string | null
        }
        Update: {
          base_rate?: number
          created_at?: string | null
          free_shipping_threshold?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          per_kg_rate?: number
          regions?: string[]
          updated_at?: string | null
        }
        Relationships: []
      }
      shortened_links: {
        Row: {
          clicks: number | null
          created_at: string
          id: string
          original_url: string
          short_code: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number | null
          created_at?: string
          id?: string
          original_url: string
          short_code: string
          updated_at?: string
          user_id: string
        }
        Update: {
          clicks?: number | null
          created_at?: string
          id?: string
          original_url?: string
          short_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sku_master: {
        Row: {
          barcode_ean: string | null
          barcode_upc: string | null
          created_at: string | null
          description: string | null
          dimensions_cm: Json | null
          id: string
          is_expirable: boolean | null
          is_lot_tracked: boolean | null
          is_serialized: boolean | null
          name: string
          product_id: string | null
          qr_code: string | null
          reorder_point: number | null
          reorder_quantity: number | null
          seller_id: string | null
          sku: string
          supplier_id: string | null
          unit_of_measure: string | null
          updated_at: string | null
          variant_id: string | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          barcode_ean?: string | null
          barcode_upc?: string | null
          created_at?: string | null
          description?: string | null
          dimensions_cm?: Json | null
          id?: string
          is_expirable?: boolean | null
          is_lot_tracked?: boolean | null
          is_serialized?: boolean | null
          name: string
          product_id?: string | null
          qr_code?: string | null
          reorder_point?: number | null
          reorder_quantity?: number | null
          seller_id?: string | null
          sku: string
          supplier_id?: string | null
          unit_of_measure?: string | null
          updated_at?: string | null
          variant_id?: string | null
          weight_kg?: number | null
        }
        Update: {
          barcode_ean?: string | null
          barcode_upc?: string | null
          created_at?: string | null
          description?: string | null
          dimensions_cm?: Json | null
          id?: string
          is_expirable?: boolean | null
          is_lot_tracked?: boolean | null
          is_serialized?: boolean | null
          name?: string
          product_id?: string | null
          qr_code?: string | null
          reorder_point?: number | null
          reorder_quantity?: number | null
          seller_id?: string | null
          sku?: string
          supplier_id?: string | null
          unit_of_measure?: string | null
          updated_at?: string | null
          variant_id?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sku_master_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      slider_ad_impressions: {
        Row: {
          ad_id: string
          clicked: boolean | null
          created_at: string | null
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_id: string
          clicked?: boolean | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          ad_id?: string
          clicked?: boolean | null
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "slider_ad_impressions_ad_id_fkey"
            columns: ["ad_id"]
            isOneToOne: false
            referencedRelation: "seller_slider_ads"
            referencedColumns: ["id"]
          },
        ]
      }
      slider_ad_settings: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          fee_per_day: number | null
          id: string
          is_active: boolean | null
          max_ads_shown: number | null
          max_duration_days: number | null
          min_duration_days: number | null
          placement_key: string
          placement_label: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          fee_per_day?: number | null
          id?: string
          is_active?: boolean | null
          max_ads_shown?: number | null
          max_duration_days?: number | null
          min_duration_days?: number | null
          placement_key: string
          placement_label: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          fee_per_day?: number | null
          id?: string
          is_active?: boolean | null
          max_ads_shown?: number | null
          max_duration_days?: number | null
          min_duration_days?: number | null
          placement_key?: string
          placement_label?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      smart_bidding_rules: {
        Row: {
          action_type: string
          action_value: number
          condition_type: string
          condition_value: number
          created_at: string | null
          id: string
          is_active: boolean | null
          last_triggered_at: string | null
          rule_type: string
          sponsored_product_id: string | null
          trigger_count: number | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          action_value: number
          condition_type: string
          condition_value: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          rule_type: string
          sponsored_product_id?: string | null
          trigger_count?: number | null
        }
        Update: {
          action_type?: string
          action_value?: number
          condition_type?: string
          condition_value?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          rule_type?: string
          sponsored_product_id?: string | null
          trigger_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_bidding_rules_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      smm_ad_campaigns: {
        Row: {
          ad_content: Json | null
          ad_type: string
          budget: number | null
          budget_type: string | null
          campaign_name: string
          client_account_id: string
          created_at: string | null
          end_date: string | null
          id: string
          performance_metrics: Json | null
          platform: string
          start_date: string | null
          status: string | null
          target_audience: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ad_content?: Json | null
          ad_type?: string
          budget?: number | null
          budget_type?: string | null
          campaign_name: string
          client_account_id: string
          created_at?: string | null
          end_date?: string | null
          id?: string
          performance_metrics?: Json | null
          platform: string
          start_date?: string | null
          status?: string | null
          target_audience?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ad_content?: Json | null
          ad_type?: string
          budget?: number | null
          budget_type?: string | null
          campaign_name?: string
          client_account_id?: string
          created_at?: string | null
          end_date?: string | null
          id?: string
          performance_metrics?: Json | null
          platform?: string
          start_date?: string | null
          status?: string | null
          target_audience?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_ad_campaigns_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "smm_client_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      smm_analytics: {
        Row: {
          client_account_id: string | null
          id: string
          metric_type: string
          metric_value: number | null
          post_id: string | null
          recorded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_account_id?: string | null
          id?: string
          metric_type: string
          metric_value?: number | null
          post_id?: string | null
          recorded_at?: string
          user_id: string
        }
        Update: {
          client_account_id?: string | null
          id?: string
          metric_type?: string
          metric_value?: number | null
          post_id?: string | null
          recorded_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_analytics_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "smm_client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smm_analytics_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "smm_scheduled_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      smm_client_accounts: {
        Row: {
          access_token_encrypted: string | null
          account_id: string | null
          account_name: string
          client_email: string | null
          client_name: string
          created_at: string
          deletion_protected: boolean | null
          id: string
          is_locked: boolean | null
          last_activity_at: string | null
          lock_reason: string | null
          metadata: Json | null
          monthly_fee: number | null
          original_owner_id: string | null
          platform: string
          refresh_token_encrypted: string | null
          security_level: string | null
          status: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_token_encrypted?: string | null
          account_id?: string | null
          account_name: string
          client_email?: string | null
          client_name: string
          created_at?: string
          deletion_protected?: boolean | null
          id?: string
          is_locked?: boolean | null
          last_activity_at?: string | null
          lock_reason?: string | null
          metadata?: Json | null
          monthly_fee?: number | null
          original_owner_id?: string | null
          platform: string
          refresh_token_encrypted?: string | null
          security_level?: string | null
          status?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          access_token_encrypted?: string | null
          account_id?: string | null
          account_name?: string
          client_email?: string | null
          client_name?: string
          created_at?: string
          deletion_protected?: boolean | null
          id?: string
          is_locked?: boolean | null
          last_activity_at?: string | null
          lock_reason?: string | null
          metadata?: Json | null
          monthly_fee?: number | null
          original_owner_id?: string | null
          platform?: string
          refresh_token_encrypted?: string | null
          security_level?: string | null
          status?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      smm_content_templates: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          name: string
          platform: string | null
          usage_count: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          name: string
          platform?: string | null
          usage_count?: number | null
          user_id: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          name?: string
          platform?: string | null
          usage_count?: number | null
          user_id?: string
        }
        Relationships: []
      }
      smm_scheduled_posts: {
        Row: {
          client_account_id: string
          content: string
          created_at: string
          error_message: string | null
          id: string
          media_type: string | null
          media_urls: Json | null
          platform: string
          post_result: Json | null
          retry_count: number | null
          scheduled_for: string
          status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_account_id: string
          content: string
          created_at?: string
          error_message?: string | null
          id?: string
          media_type?: string | null
          media_urls?: Json | null
          platform: string
          post_result?: Json | null
          retry_count?: number | null
          scheduled_for: string
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_account_id?: string
          content?: string
          created_at?: string
          error_message?: string | null
          id?: string
          media_type?: string | null
          media_urls?: Json | null
          platform?: string
          post_result?: Json | null
          retry_count?: number | null
          scheduled_for?: string
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_scheduled_posts_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "smm_client_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      smm_security_audit: {
        Row: {
          action_details: Json | null
          action_type: string
          blocked: boolean | null
          client_account_id: string | null
          created_at: string | null
          id: string
          ip_address: string | null
          risk_level: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_details?: Json | null
          action_type: string
          blocked?: boolean | null
          client_account_id?: string | null
          created_at?: string | null
          id?: string
          ip_address?: string | null
          risk_level?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action_details?: Json | null
          action_type?: string
          blocked?: boolean | null
          client_account_id?: string | null
          created_at?: string | null
          id?: string
          ip_address?: string | null
          risk_level?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_security_audit_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "smm_client_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      smm_service_pricing: {
        Row: {
          base_price: number
          created_at: string | null
          currency: string | null
          description: string | null
          id: string
          is_active: boolean | null
          price_per_ad: number | null
          price_per_month: number | null
          price_per_post: number | null
          service_name: string
          service_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          base_price?: number
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          price_per_ad?: number | null
          price_per_month?: number | null
          price_per_post?: number | null
          service_name: string
          service_type?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          base_price?: number
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          price_per_ad?: number | null
          price_per_month?: number | null
          price_per_post?: number | null
          service_name?: string
          service_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      smm_service_transactions: {
        Row: {
          admin_commission: number | null
          amount: number
          client_account_id: string | null
          created_at: string | null
          description: string | null
          id: string
          net_amount: number | null
          pricing_id: string | null
          status: string | null
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_commission?: number | null
          amount?: number
          client_account_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          net_amount?: number | null
          pricing_id?: string | null
          status?: string | null
          transaction_type?: string
          user_id: string
        }
        Update: {
          admin_commission?: number | null
          amount?: number
          client_account_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          net_amount?: number | null
          pricing_id?: string | null
          status?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_service_transactions_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "smm_client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smm_service_transactions_pricing_id_fkey"
            columns: ["pricing_id"]
            isOneToOne: false
            referencedRelation: "smm_service_pricing"
            referencedColumns: ["id"]
          },
        ]
      }
      social_media_connections: {
        Row: {
          access_token: string | null
          account_name: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          platform: string
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          account_name?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          platform: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_token?: string | null
          account_name?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          platform?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      social_media_uploads: {
        Row: {
          created_at: string | null
          description: string | null
          error_message: string | null
          id: string
          platform: string
          post_id: string | null
          project_id: string | null
          status: string | null
          title: string | null
          uploaded_at: string | null
          user_id: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          error_message?: string | null
          id?: string
          platform: string
          post_id?: string | null
          project_id?: string | null
          status?: string | null
          title?: string | null
          uploaded_at?: string | null
          user_id: string
          video_url?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          error_message?: string | null
          id?: string
          platform?: string
          post_id?: string | null
          project_id?: string | null
          status?: string | null
          title?: string | null
          uploaded_at?: string | null
          user_id?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_media_uploads_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "content_creator_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsored_listing_commissions: {
        Row: {
          amount: number
          commission_type: string
          created_at: string | null
          id: string
          level_from_source: number | null
          paid_at: string | null
          recipient_id: string
          sponsored_listing_id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          commission_type: string
          created_at?: string | null
          id?: string
          level_from_source?: number | null
          paid_at?: string | null
          recipient_id: string
          sponsored_listing_id: string
          status?: string | null
        }
        Update: {
          amount?: number
          commission_type?: string
          created_at?: string | null
          id?: string
          level_from_source?: number | null
          paid_at?: string | null
          recipient_id?: string
          sponsored_listing_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sponsored_listing_commissions_sponsored_listing_id_fkey"
            columns: ["sponsored_listing_id"]
            isOneToOne: false
            referencedRelation: "sponsored_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsored_listing_impressions: {
        Row: {
          clicked_at: string | null
          converted_at: string | null
          cost_per_impression: number | null
          device_type: string | null
          id: string
          impression_at: string | null
          is_clicked: boolean | null
          is_converted: boolean | null
          placement: string | null
          sponsored_listing_id: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string | null
          converted_at?: string | null
          cost_per_impression?: number | null
          device_type?: string | null
          id?: string
          impression_at?: string | null
          is_clicked?: boolean | null
          is_converted?: boolean | null
          placement?: string | null
          sponsored_listing_id?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          clicked_at?: string | null
          converted_at?: string | null
          cost_per_impression?: number | null
          device_type?: string | null
          id?: string
          impression_at?: string | null
          is_clicked?: boolean | null
          is_converted?: boolean | null
          placement?: string | null
          sponsored_listing_id?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sponsored_listing_impressions_sponsored_listing_id_fkey"
            columns: ["sponsored_listing_id"]
            isOneToOne: false
            referencedRelation: "sponsored_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsored_listing_settings: {
        Row: {
          boost_multiplier: number | null
          cost_per_impression: number | null
          created_at: string | null
          default_cpm_rate: number | null
          default_leadership_percent: number | null
          default_max_impressions: number | null
          default_referrer_percent: number | null
          default_stairstep_percent: number | null
          default_unilevel_percent: number | null
          enable_affiliate_commissions: boolean | null
          id: string
          instructions: string | null
          is_enabled: boolean | null
          leadership_percentage: number | null
          listing_type: string
          max_budget: number | null
          max_duration_days: number | null
          max_impressions_per_day: number | null
          min_budget: number | null
          min_duration_days: number | null
          min_impressions_per_day: number | null
          referrer_commission_percentage: number | null
          stairstep_percentage: number | null
          unilevel_percentage: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          boost_multiplier?: number | null
          cost_per_impression?: number | null
          created_at?: string | null
          default_cpm_rate?: number | null
          default_leadership_percent?: number | null
          default_max_impressions?: number | null
          default_referrer_percent?: number | null
          default_stairstep_percent?: number | null
          default_unilevel_percent?: number | null
          enable_affiliate_commissions?: boolean | null
          id?: string
          instructions?: string | null
          is_enabled?: boolean | null
          leadership_percentage?: number | null
          listing_type: string
          max_budget?: number | null
          max_duration_days?: number | null
          max_impressions_per_day?: number | null
          min_budget?: number | null
          min_duration_days?: number | null
          min_impressions_per_day?: number | null
          referrer_commission_percentage?: number | null
          stairstep_percentage?: number | null
          unilevel_percentage?: number | null
          updated_at?: string | null
        }
        Update: {
          boost_multiplier?: number | null
          cost_per_impression?: number | null
          created_at?: string | null
          default_cpm_rate?: number | null
          default_leadership_percent?: number | null
          default_max_impressions?: number | null
          default_referrer_percent?: number | null
          default_stairstep_percent?: number | null
          default_unilevel_percent?: number | null
          enable_affiliate_commissions?: boolean | null
          id?: string
          instructions?: string | null
          is_enabled?: boolean | null
          leadership_percentage?: number | null
          listing_type?: string
          max_budget?: number | null
          max_duration_days?: number | null
          max_impressions_per_day?: number | null
          min_budget?: number | null
          min_duration_days?: number | null
          min_impressions_per_day?: number | null
          referrer_commission_percentage?: number | null
          stairstep_percentage?: number | null
          unilevel_percentage?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      sponsored_listings: {
        Row: {
          admin_notes: string | null
          admin_only_profit: boolean | null
          admin_profit: number | null
          approved_at: string | null
          approved_by: string | null
          boost_multiplier: number | null
          budget_amount: number
          clicks: number | null
          cpm_rate: number | null
          created_at: string | null
          ctr: number | null
          daily_budget: number | null
          daily_impression_cap: number | null
          duration_days: number
          enable_leadership: boolean | null
          enable_stairstep: boolean | null
          enable_unilevel: boolean | null
          end_date: string | null
          id: string
          impressions: number | null
          impressions_delivered: number | null
          last_impression_at: string | null
          leadership_commission_paid: number | null
          listing_id: string
          listing_image_url: string | null
          listing_title: string
          listing_type: string
          max_impressions: number | null
          payment_proof_url: string | null
          payment_reference: string | null
          performance_score: number | null
          priority_score: number | null
          quality_score: number | null
          referrer_commission_earned: number | null
          referrer_commission_paid: number | null
          referrer_commission_percent: number | null
          referrer_id: string | null
          spent_amount: number | null
          stairstep_commission_paid: number | null
          start_date: string | null
          status: string
          target_audience: Json | null
          total_impressions_target: number | null
          unilevel_commission_paid: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          admin_only_profit?: boolean | null
          admin_profit?: number | null
          approved_at?: string | null
          approved_by?: string | null
          boost_multiplier?: number | null
          budget_amount?: number
          clicks?: number | null
          cpm_rate?: number | null
          created_at?: string | null
          ctr?: number | null
          daily_budget?: never
          daily_impression_cap?: number | null
          duration_days?: number
          enable_leadership?: boolean | null
          enable_stairstep?: boolean | null
          enable_unilevel?: boolean | null
          end_date?: string | null
          id?: string
          impressions?: number | null
          impressions_delivered?: number | null
          last_impression_at?: string | null
          leadership_commission_paid?: number | null
          listing_id: string
          listing_image_url?: string | null
          listing_title: string
          listing_type: string
          max_impressions?: number | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          performance_score?: number | null
          priority_score?: number | null
          quality_score?: number | null
          referrer_commission_earned?: number | null
          referrer_commission_paid?: number | null
          referrer_commission_percent?: number | null
          referrer_id?: string | null
          spent_amount?: number | null
          stairstep_commission_paid?: number | null
          start_date?: string | null
          status?: string
          target_audience?: Json | null
          total_impressions_target?: number | null
          unilevel_commission_paid?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          admin_only_profit?: boolean | null
          admin_profit?: number | null
          approved_at?: string | null
          approved_by?: string | null
          boost_multiplier?: number | null
          budget_amount?: number
          clicks?: number | null
          cpm_rate?: number | null
          created_at?: string | null
          ctr?: number | null
          daily_budget?: never
          daily_impression_cap?: number | null
          duration_days?: number
          enable_leadership?: boolean | null
          enable_stairstep?: boolean | null
          enable_unilevel?: boolean | null
          end_date?: string | null
          id?: string
          impressions?: number | null
          impressions_delivered?: number | null
          last_impression_at?: string | null
          leadership_commission_paid?: number | null
          listing_id?: string
          listing_image_url?: string | null
          listing_title?: string
          listing_type?: string
          max_impressions?: number | null
          payment_proof_url?: string | null
          payment_reference?: string | null
          performance_score?: number | null
          priority_score?: number | null
          quality_score?: number | null
          referrer_commission_earned?: number | null
          referrer_commission_paid?: number | null
          referrer_commission_percent?: number | null
          referrer_id?: string | null
          spent_amount?: number | null
          stairstep_commission_paid?: number | null
          start_date?: string | null
          status?: string
          target_audience?: Json | null
          total_impressions_target?: number | null
          unilevel_commission_paid?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sponsored_placements: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          max_ads: number | null
          placement_key: string
          placement_name: string
          placement_type: string
          priority_weight: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_ads?: number | null
          placement_key: string
          placement_name: string
          placement_type: string
          priority_weight?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_ads?: number | null
          placement_key?: string
          placement_name?: string
          placement_type?: string
          priority_weight?: number | null
        }
        Relationships: []
      }
      sponsored_products: {
        Row: {
          bid_amount: number
          campaign_name: string
          clicks: number | null
          conversion_rate: number | null
          conversions: number | null
          cost_per_impression: number | null
          created_at: string | null
          daily_budget: number
          delivery_status: string | null
          end_date: string | null
          frequency_cap: number | null
          id: string
          impressions: number | null
          impressions_allocated: number | null
          impressions_remaining: number | null
          is_learning_phase: boolean | null
          learning_phase_data: Json | null
          optimization_goal: string | null
          placements: string[] | null
          product_id: string | null
          quality_score: number | null
          relevance_score: number | null
          revenue_generated: number | null
          roas: number | null
          seller_id: string
          spent_amount: number
          start_date: string | null
          status: string | null
          target_roas: number | null
          total_budget: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bid_amount?: number
          campaign_name: string
          clicks?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          cost_per_impression?: number | null
          created_at?: string | null
          daily_budget?: number
          delivery_status?: string | null
          end_date?: string | null
          frequency_cap?: number | null
          id?: string
          impressions?: number | null
          impressions_allocated?: number | null
          impressions_remaining?: number | null
          is_learning_phase?: boolean | null
          learning_phase_data?: Json | null
          optimization_goal?: string | null
          placements?: string[] | null
          product_id?: string | null
          quality_score?: number | null
          relevance_score?: number | null
          revenue_generated?: number | null
          roas?: number | null
          seller_id: string
          spent_amount?: number
          start_date?: string | null
          status?: string | null
          target_roas?: number | null
          total_budget?: number
          updated_at?: string | null
        }
        Update: {
          bid_amount?: number
          campaign_name?: string
          clicks?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          cost_per_impression?: number | null
          created_at?: string | null
          daily_budget?: number
          delivery_status?: string | null
          end_date?: string | null
          frequency_cap?: number | null
          id?: string
          impressions?: number | null
          impressions_allocated?: number | null
          impressions_remaining?: number | null
          is_learning_phase?: boolean | null
          learning_phase_data?: Json | null
          optimization_goal?: string | null
          placements?: string[] | null
          product_id?: string | null
          quality_score?: number | null
          relevance_score?: number | null
          revenue_generated?: number | null
          roas?: number | null
          seller_id?: string
          spent_amount?: number
          start_date?: string | null
          status?: string | null
          target_roas?: number | null
          total_budget?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      stair_step_config: {
        Row: {
          active: boolean | null
          breakaway_percentage: number | null
          commission_percentage: number
          created_at: string
          id: string
          months_to_qualify: number
          qualification_type: string
          sales_quota: number
          step_name: string
          step_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          breakaway_percentage?: number | null
          commission_percentage: number
          created_at?: string
          id?: string
          months_to_qualify?: number
          qualification_type?: string
          sales_quota: number
          step_name: string
          step_number: number
          updated_at?: string
        }
        Update: {
          active?: boolean | null
          breakaway_percentage?: number | null
          commission_percentage?: number
          created_at?: string
          id?: string
          months_to_qualify?: number
          qualification_type?: string
          sales_quota?: number
          step_name?: string
          step_number?: number
          updated_at?: string
        }
        Relationships: []
      }
      stock_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string | null
          current_level: number | null
          id: string
          is_acknowledged: boolean | null
          seller_id: string | null
          sku_id: string
          threshold: number | null
          warehouse_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string | null
          current_level?: number | null
          id?: string
          is_acknowledged?: boolean | null
          seller_id?: string | null
          sku_id: string
          threshold?: number | null
          warehouse_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string | null
          current_level?: number | null
          id?: string
          is_acknowledged?: boolean | null
          seller_id?: string | null
          sku_id?: string
          threshold?: number | null
          warehouse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_alerts_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_alerts_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          created_at: string
          id: string
          inventory_id: string
          movement_type: string
          new_quantity: number
          notes: string | null
          performed_by: string | null
          previous_quantity: number
          quantity: number
          reference_id: string | null
          reference_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          inventory_id: string
          movement_type: string
          new_quantity: number
          notes?: string | null
          performed_by?: string | null
          previous_quantity: number
          quantity: number
          reference_id?: string | null
          reference_type?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          inventory_id?: string
          movement_type?: string
          new_quantity?: number
          notes?: string | null
          performed_by?: string | null
          previous_quantity?: number
          quantity?: number
          reference_id?: string | null
          reference_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_replenishment: {
        Row: {
          approved_by: string | null
          approved_quantity: number | null
          created_at: string
          expected_date: string | null
          id: string
          inventory_id: string
          notes: string | null
          received_date: string | null
          requested_by: string | null
          requested_quantity: number
          status: string
          supplier_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          approved_quantity?: number | null
          created_at?: string
          expected_date?: string | null
          id?: string
          inventory_id: string
          notes?: string | null
          received_date?: string | null
          requested_by?: string | null
          requested_quantity: number
          status?: string
          supplier_name?: string | null
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          approved_quantity?: number | null
          created_at?: string
          expected_date?: string | null
          id?: string
          inventory_id?: string
          notes?: string | null
          received_date?: string | null
          requested_by?: string | null
          requested_quantity?: number
          status?: string
          supplier_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_replenishment_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      stories: {
        Row: {
          comments_count: number | null
          created_at: string
          expires_at: string
          id: string
          media_type: string
          media_url: string
          metadata: Json | null
          reactions_count: number | null
          shares_count: number | null
          user_id: string
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          comments_count?: number | null
          created_at?: string
          expires_at?: string
          id?: string
          media_type?: string
          media_url: string
          metadata?: Json | null
          reactions_count?: number | null
          shares_count?: number | null
          user_id: string
          views_count?: number | null
        }
        Update: {
          comments_count?: number | null
          created_at?: string
          expires_at?: string
          id?: string
          media_type?: string
          media_url?: string
          metadata?: Json | null
          reactions_count?: number | null
          shares_count?: number | null
          user_id?: string
          views_count?: number | null
        }
        Relationships: []
      }
      story_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          story_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          story_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          story_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "story_comments_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "stories"
            referencedColumns: ["id"]
          },
        ]
      }
      story_reactions: {
        Row: {
          created_at: string
          id: string
          reaction_type: string
          story_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reaction_type?: string
          story_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reaction_type?: string
          story_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "story_reactions_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "stories"
            referencedColumns: ["id"]
          },
        ]
      }
      story_shares: {
        Row: {
          created_at: string
          id: string
          story_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          story_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          story_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "story_shares_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "stories"
            referencedColumns: ["id"]
          },
        ]
      }
      sub_admin_roles: {
        Row: {
          added_by: string | null
          allowed_tabs: string[] | null
          can_edit: boolean | null
          created_at: string | null
          id: string
          is_active: boolean | null
          role_name: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          allowed_tabs?: string[] | null
          can_edit?: boolean | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          role_name?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          added_by?: string | null
          allowed_tabs?: string[] | null
          can_edit?: boolean | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          role_name?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscription_commissions: {
        Row: {
          amount: number
          commission_type: string
          created_at: string
          from_user_id: string
          id: string
          level: number | null
          status: string | null
          subscription_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          commission_type: string
          created_at?: string
          from_user_id: string
          id?: string
          level?: number | null
          status?: string | null
          subscription_id: string
          user_id: string
        }
        Update: {
          amount?: number
          commission_type?: string
          created_at?: string
          from_user_id?: string
          id?: string
          level?: number | null
          status?: string | null
          subscription_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_commissions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "website_builder_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_products: {
        Row: {
          admin_markup_fixed: number | null
          admin_markup_percent: number | null
          admin_notes: string | null
          approved_at: string | null
          approved_by: string | null
          barcode: string | null
          category_id: string | null
          created_at: string
          currency: string | null
          description: string | null
          final_price: number | null
          id: string
          images: Json | null
          is_active: boolean | null
          min_order_quantity: number | null
          name: string
          sku: string | null
          specifications: Json | null
          status: string
          stock_quantity: number | null
          supplier_id: string
          supplier_price: number
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_markup_fixed?: number | null
          admin_markup_percent?: number | null
          admin_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          final_price?: number | null
          id?: string
          images?: Json | null
          is_active?: boolean | null
          min_order_quantity?: number | null
          name: string
          sku?: string | null
          specifications?: Json | null
          status?: string
          stock_quantity?: number | null
          supplier_id: string
          supplier_price: number
          unit?: string | null
          updated_at?: string
        }
        Update: {
          admin_markup_fixed?: number | null
          admin_markup_percent?: number | null
          admin_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          final_price?: number | null
          id?: string
          images?: Json | null
          is_active?: boolean | null
          min_order_quantity?: number | null
          name?: string
          sku?: string | null
          specifications?: Json | null
          status?: string
          stock_quantity?: number | null
          supplier_id?: string
          supplier_price?: number
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_products_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          address: string | null
          approved_at: string | null
          approved_by: string | null
          bir_url: string | null
          business_permit_url: string | null
          commission_rate: number | null
          company_name: string
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          description: string | null
          dti_url: string | null
          email_verified: boolean | null
          id: string
          logo_url: string | null
          notes: string | null
          status: string
          updated_at: string
          user_id: string
          verification_code: string | null
          verification_expires_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bir_url?: string | null
          business_permit_url?: string | null
          commission_rate?: number | null
          company_name: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          dti_url?: string | null
          email_verified?: boolean | null
          id?: string
          logo_url?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id: string
          verification_code?: string | null
          verification_expires_at?: string | null
        }
        Update: {
          address?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bir_url?: string | null
          business_permit_url?: string | null
          commission_rate?: number | null
          company_name?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          dti_url?: string | null
          email_verified?: boolean | null
          id?: string
          logo_url?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          verification_code?: string | null
          verification_expires_at?: string | null
        }
        Relationships: []
      }
      surge_rules: {
        Row: {
          city_id: string | null
          conditions: Json | null
          created_at: string | null
          end_time: string | null
          id: string
          is_active: boolean | null
          multiplier: number | null
          name: string
          start_time: string | null
          trigger_type: string
        }
        ComputedFields: never
        Insert: {
          city_id?: string | null
          conditions?: Json | null
          created_at?: string | null
          end_time?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          name: string
          start_time?: string | null
          trigger_type: string
        }
        Update: {
          city_id?: string | null
          conditions?: Json | null
          created_at?: string | null
          end_time?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          name?: string
          start_time?: string | null
          trigger_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "surge_rules_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          description: string | null
          environment: string | null
          id: string
          key: string
          updated_at: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          environment?: string | null
          id?: string
          key: string
          updated_at?: string | null
          value?: string | null
        }
        Update: {
          description?: string | null
          environment?: string | null
          id?: string
          key?: string
          updated_at?: string | null
          value?: string | null
        }
        Relationships: []
      }
      teachers_resource_commission_settings: {
        Row: {
          commission_type: string
          commission_value: number
          created_at: string
          id: string
          is_active: boolean
          resource_label: string
          resource_type: string
          service_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commission_type?: string
          commission_value?: number
          created_at?: string
          id?: string
          is_active?: boolean
          resource_label: string
          resource_type: string
          service_price?: number
          updated_at?: string
        }
        Update: {
          commission_type?: string
          commission_value?: number
          created_at?: string
          id?: string
          is_active?: boolean
          resource_label?: string
          resource_type?: string
          service_price?: number
          updated_at?: string
        }
        Relationships: []
      }
      teachers_resource_referral_earnings: {
        Row: {
          commission_amount: number
          commission_type: string
          commission_value: number
          created_at: string
          id: string
          referred_user_id: string
          referrer_id: string
          resource_type: string
          service_amount: number
          status: string
        }
        ComputedFields: never
        Insert: {
          commission_amount?: number
          commission_type?: string
          commission_value?: number
          created_at?: string
          id?: string
          referred_user_id: string
          referrer_id: string
          resource_type: string
          service_amount?: number
          status?: string
        }
        Update: {
          commission_amount?: number
          commission_type?: string
          commission_value?: number
          created_at?: string
          id?: string
          referred_user_id?: string
          referrer_id?: string
          resource_type?: string
          service_amount?: number
          status?: string
        }
        Relationships: []
      }
      travel_availability: {
        Row: {
          available_date: string
          available_slots: number | null
          booked_slots: number | null
          created_at: string
          id: string
          is_blocked: boolean | null
          package_id: string | null
          price_override: number | null
        }
        ComputedFields: never
        Insert: {
          available_date: string
          available_slots?: number | null
          booked_slots?: number | null
          created_at?: string
          id?: string
          is_blocked?: boolean | null
          package_id?: string | null
          price_override?: number | null
        }
        Update: {
          available_date?: string
          available_slots?: number | null
          booked_slots?: number | null
          created_at?: string
          id?: string
          is_blocked?: boolean | null
          package_id?: string | null
          price_override?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "travel_availability_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "travel_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      travel_booking_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_type: string | null
          setting_value: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_type?: string | null
          setting_value?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_type?: string | null
          setting_value?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      travel_clicks: {
        Row: {
          created_at: string
          id: string
          partner_id: string
          ref_code: string | null
          search_query: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_id: string
          ref_code?: string | null
          search_query?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          partner_id?: string
          ref_code?: string | null
          search_query?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "travel_clicks_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "travel_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      travel_packages: {
        Row: {
          address: string | null
          amenities: Json | null
          check_in_time: string | null
          check_out_time: string | null
          created_at: string
          destination: string
          exclusions: Json | null
          gallery_images: Json | null
          id: string
          inclusions: Json | null
          is_active: boolean | null
          is_featured: boolean | null
          latitude: number | null
          longitude: number | null
          max_guests: number | null
          max_nights: number | null
          min_guests: number | null
          min_nights: number | null
          package_name: string
          package_type: string | null
          policies: Json | null
          price_per_night: number | null
          price_per_person: number | null
          provider_id: string
          rating_average: number | null
          review_count: number | null
          service_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          amenities?: Json | null
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          destination: string
          exclusions?: Json | null
          gallery_images?: Json | null
          id?: string
          inclusions?: Json | null
          is_active?: boolean | null
          is_featured?: boolean | null
          latitude?: number | null
          longitude?: number | null
          max_guests?: number | null
          max_nights?: number | null
          min_guests?: number | null
          min_nights?: number | null
          package_name: string
          package_type?: string | null
          policies?: Json | null
          price_per_night?: number | null
          price_per_person?: number | null
          provider_id: string
          rating_average?: number | null
          review_count?: number | null
          service_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          amenities?: Json | null
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          destination?: string
          exclusions?: Json | null
          gallery_images?: Json | null
          id?: string
          inclusions?: Json | null
          is_active?: boolean | null
          is_featured?: boolean | null
          latitude?: number | null
          longitude?: number | null
          max_guests?: number | null
          max_nights?: number | null
          min_guests?: number | null
          min_nights?: number | null
          package_name?: string
          package_type?: string | null
          policies?: Json | null
          price_per_night?: number | null
          price_per_person?: number | null
          provider_id?: string
          rating_average?: number | null
          review_count?: number | null
          service_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "travel_packages_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      travel_partners: {
        Row: {
          category: string
          commission_note: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          sort_order: number
          url_template: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          commission_note?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          sort_order?: number
          url_template: string
        }
        Update: {
          category?: string
          commission_note?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          sort_order?: number
          url_template?: string
        }
        Relationships: []
      }
      treasure_admin_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      treasure_hunt_completions: {
        Row: {
          completed_at: string
          credits_earned: number
          id: string
          level_number: number
          symbols_found: number
          time_taken_seconds: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          credits_earned?: number
          id?: string
          level_number: number
          symbols_found: number
          time_taken_seconds?: number | null
          user_id: string
        }
        Update: {
          completed_at?: string
          credits_earned?: number
          id?: string
          level_number?: number
          symbols_found?: number
          time_taken_seconds?: number | null
          user_id?: string
        }
        Relationships: []
      }
      treasure_hunt_levels: {
        Row: {
          created_at: string
          credit_reward: number
          description: string | null
          difficulty_multiplier: number
          id: string
          is_active: boolean
          level_number: number
          map_image_url: string | null
          name: string
          required_symbols: number
          symbols: string[] | null
          time_limit_seconds: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credit_reward?: number
          description?: string | null
          difficulty_multiplier?: number
          id?: string
          is_active?: boolean
          level_number: number
          map_image_url?: string | null
          name: string
          required_symbols?: number
          symbols?: string[] | null
          time_limit_seconds?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          credit_reward?: number
          description?: string | null
          difficulty_multiplier?: number
          id?: string
          is_active?: boolean
          level_number?: number
          map_image_url?: string | null
          name?: string
          required_symbols?: number
          symbols?: string[] | null
          time_limit_seconds?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      treasure_hunt_progress: {
        Row: {
          created_at: string
          current_level: number
          id: string
          last_played_at: string
          symbols_found: number
          total_credits_earned: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_level?: number
          id?: string
          last_played_at?: string
          symbols_found?: number
          total_credits_earned?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_level?: number
          id?: string
          last_played_at?: string
          symbols_found?: number
          total_credits_earned?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      treasure_wallet: {
        Row: {
          created_at: string
          diamonds: number
          gems: number
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diamonds?: number
          gems?: number
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          diamonds?: number
          gems?: number
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      upline_transfer_requests: {
        Row: {
          admin_notes: string | null
          created_at: string | null
          current_upline_id: string | null
          id: string
          processed_at: string | null
          processed_by: string | null
          reason: string | null
          requested_upline_id: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string | null
          current_upline_id?: string | null
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          reason?: string | null
          requested_upline_id: string
          status?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string | null
          current_upline_id?: string | null
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          reason?: string | null
          requested_upline_id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "upline_transfer_requests_current_upline_id_fkey"
            columns: ["current_upline_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "upline_transfer_requests_requested_upline_id_fkey"
            columns: ["requested_upline_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ad_preferences: {
        Row: {
          id: string
          interest_tags: Json | null
          last_updated: string | null
          purchase_history: Json | null
          user_id: string | null
          viewed_categories: string[] | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          interest_tags?: Json | null
          last_updated?: string | null
          purchase_history?: Json | null
          user_id?: string | null
          viewed_categories?: string[] | null
        }
        Update: {
          id?: string
          interest_tags?: Json | null
          last_updated?: string | null
          purchase_history?: Json | null
          user_id?: string | null
          viewed_categories?: string[] | null
        }
        Relationships: []
      }
      user_ad_views: {
        Row: {
          ad_id: string
          id: string
          is_valid_view: boolean | null
          sponsored_product_id: string | null
          user_id: string
          view_date: string
          view_duration_seconds: number | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          ad_id: string
          id?: string
          is_valid_view?: boolean | null
          sponsored_product_id?: string | null
          user_id: string
          view_date?: string
          view_duration_seconds?: number | null
          viewed_at?: string
        }
        Update: {
          ad_id?: string
          id?: string
          is_valid_view?: boolean | null
          sponsored_product_id?: string | null
          user_id?: string
          view_date?: string
          view_duration_seconds?: number | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ad_views_sponsored_product_id_fkey"
            columns: ["sponsored_product_id"]
            isOneToOne: false
            referencedRelation: "sponsored_products"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ads: {
        Row: {
          admin_notes: string | null
          budget_diamonds: number
          clicks_count: number
          conversions_count: number
          cost_per_view: number
          created_at: string | null
          description: string | null
          end_date: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          link_url: string | null
          objective: string | null
          placement: string | null
          spent_diamonds: number
          start_date: string | null
          status: string
          target_age_max: number | null
          target_age_min: number | null
          target_barangay: string | null
          target_behavior: string[] | null
          target_category: string | null
          target_city: string | null
          target_country: string | null
          target_device: string[] | null
          target_gender: string | null
          target_interests: string[] | null
          target_language: string | null
          target_province: string | null
          title: string
          updated_at: string | null
          user_id: string
          video_url: string | null
          views_count: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          budget_diamonds?: number
          clicks_count?: number
          conversions_count?: number
          cost_per_view?: number
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_url?: string | null
          objective?: string | null
          placement?: string | null
          spent_diamonds?: number
          start_date?: string | null
          status?: string
          target_age_max?: number | null
          target_age_min?: number | null
          target_barangay?: string | null
          target_behavior?: string[] | null
          target_category?: string | null
          target_city?: string | null
          target_country?: string | null
          target_device?: string[] | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_language?: string | null
          target_province?: string | null
          title: string
          updated_at?: string | null
          user_id: string
          video_url?: string | null
          views_count?: number
        }
        Update: {
          admin_notes?: string | null
          budget_diamonds?: number
          clicks_count?: number
          conversions_count?: number
          cost_per_view?: number
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_url?: string | null
          objective?: string | null
          placement?: string | null
          spent_diamonds?: number
          start_date?: string | null
          status?: string
          target_age_max?: number | null
          target_age_min?: number | null
          target_barangay?: string | null
          target_behavior?: string[] | null
          target_category?: string | null
          target_city?: string | null
          target_country?: string | null
          target_device?: string[] | null
          target_gender?: string | null
          target_interests?: string[] | null
          target_language?: string | null
          target_province?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
          video_url?: string | null
          views_count?: number
        }
        Relationships: []
      }
      user_ai_credits: {
        Row: {
          audio_minutes_available: number
          audio_minutes_used: number
          created_at: string
          id: string
          images_available: number
          images_used: number
          total_credits: number
          updated_at: string
          user_id: string
          video_minutes_available: number
          video_minutes_used: number
        }
        ComputedFields: never
        Insert: {
          audio_minutes_available?: number
          audio_minutes_used?: number
          created_at?: string
          id?: string
          images_available?: number
          images_used?: number
          total_credits?: number
          updated_at?: string
          user_id: string
          video_minutes_available?: number
          video_minutes_used?: number
        }
        Update: {
          audio_minutes_available?: number
          audio_minutes_used?: number
          created_at?: string
          id?: string
          images_available?: number
          images_used?: number
          total_credits?: number
          updated_at?: string
          user_id?: string
          video_minutes_available?: number
          video_minutes_used?: number
        }
        Relationships: []
      }
      user_answered_questions: {
        Row: {
          answered_at: string | null
          id: string
          question_id: string
          user_id: string
          was_correct: boolean
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          id?: string
          question_id: string
          user_id: string
          was_correct: boolean
        }
        Update: {
          answered_at?: string | null
          id?: string
          question_id?: string
          user_id?: string
          was_correct?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "user_answered_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_behavior_events: {
        Row: {
          browser: string | null
          created_at: string | null
          device_type: string | null
          event_category: string | null
          event_type: string
          id: string
          metadata: Json | null
          page_url: string | null
          referrer_url: string | null
          search_query: string | null
          session_id: string | null
          target_category: string | null
          target_id: string | null
          target_name: string | null
          target_price: number | null
          target_type: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          created_at?: string | null
          device_type?: string | null
          event_category?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer_url?: string | null
          search_query?: string | null
          session_id?: string | null
          target_category?: string | null
          target_id?: string | null
          target_name?: string | null
          target_price?: number | null
          target_type?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          browser?: string | null
          created_at?: string | null
          device_type?: string | null
          event_category?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer_url?: string | null
          search_query?: string | null
          session_id?: string | null
          target_category?: string | null
          target_id?: string | null
          target_name?: string | null
          target_price?: number | null
          target_type?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      user_completed_categories: {
        Row: {
          category_id: string
          completed_at: string
          id: string
          total_levels_completed: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          completed_at?: string
          id?: string
          total_levels_completed?: number
          user_id: string
        }
        Update: {
          category_id?: string
          completed_at?: string
          id?: string
          total_levels_completed?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_completed_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "game_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      user_follows: {
        Row: {
          created_at: string | null
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string | null
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      user_hidden_tabs: {
        Row: {
          created_at: string
          hidden_by: string | null
          hidden_tabs: string[]
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hidden_by?: string | null
          hidden_tabs?: string[]
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          hidden_by?: string | null
          hidden_tabs?: string[]
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_installment_offers: {
        Row: {
          assigned_by: string | null
          created_at: string | null
          id: string
          notes: string | null
          product_id: string
          provider_id: string
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          product_id: string
          provider_id: string
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          product_id?: string
          provider_id?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_installment_offers_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "installment_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_interactions: {
        Row: {
          created_at: string | null
          id: string
          interaction_type: string
          metadata: Json | null
          target_id: string
          target_type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          interaction_type: string
          metadata?: Json | null
          target_id: string
          target_type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          interaction_type?: string
          metadata?: Json | null
          target_id?: string
          target_type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_interests: {
        Row: {
          created_at: string | null
          id: string
          interest_tag: string
          user_id: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          interest_tag: string
          user_id: string
          weight?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          interest_tag?: string
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      user_personality_profiles: {
        Row: {
          ai_personality_vector: Json | null
          communication_style: string | null
          conversation_depth: string | null
          created_at: string | null
          id: string
          is_visible: boolean | null
          languages: string[] | null
          last_active_at: string | null
          looking_for: string[] | null
          tone_preference: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_personality_vector?: Json | null
          communication_style?: string | null
          conversation_depth?: string | null
          created_at?: string | null
          id?: string
          is_visible?: boolean | null
          languages?: string[] | null
          last_active_at?: string | null
          looking_for?: string[] | null
          tone_preference?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_personality_vector?: Json | null
          communication_style?: string | null
          conversation_depth?: string | null
          created_at?: string | null
          id?: string
          is_visible?: boolean | null
          languages?: string[] | null
          last_active_at?: string | null
          looking_for?: string[] | null
          tone_preference?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_prize_claims: {
        Row: {
          claimed_at: string | null
          credits_awarded: number
          id: string
          level: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          credits_awarded: number
          id?: string
          level: number
          user_id: string
        }
        Update: {
          claimed_at?: string | null
          credits_awarded?: number
          id?: string
          level?: number
          user_id?: string
        }
        Relationships: []
      }
      user_retargeting_profiles: {
        Row: {
          ai_hub_interactions: string[] | null
          avg_order_value: number | null
          beesmate_interactions: string[] | null
          cart_products: string[] | null
          created_at: string | null
          id: string
          last_activity_at: string | null
          last_search_queries: string[] | null
          last_viewed_categories: string[] | null
          last_viewed_products: string[] | null
          purchase_history: string[] | null
          purchase_probability: number | null
          segments: string[] | null
          total_cart_adds: number | null
          total_product_views: number | null
          total_purchases: number | null
          updated_at: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_hub_interactions?: string[] | null
          avg_order_value?: number | null
          beesmate_interactions?: string[] | null
          cart_products?: string[] | null
          created_at?: string | null
          id?: string
          last_activity_at?: string | null
          last_search_queries?: string[] | null
          last_viewed_categories?: string[] | null
          last_viewed_products?: string[] | null
          purchase_history?: string[] | null
          purchase_probability?: number | null
          segments?: string[] | null
          total_cart_adds?: number | null
          total_product_views?: number | null
          total_purchases?: number | null
          updated_at?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          ai_hub_interactions?: string[] | null
          avg_order_value?: number | null
          beesmate_interactions?: string[] | null
          cart_products?: string[] | null
          created_at?: string | null
          id?: string
          last_activity_at?: string | null
          last_search_queries?: string[] | null
          last_viewed_categories?: string[] | null
          last_viewed_products?: string[] | null
          purchase_history?: string[] | null
          purchase_probability?: number | null
          segments?: string[] | null
          total_cart_adds?: number | null
          total_product_views?: number | null
          total_purchases?: number | null
          updated_at?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      user_unlocked_categories: {
        Row: {
          category_id: string
          id: string
          unlocked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          id?: string
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          category_id?: string
          id?: string
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_unlocked_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "game_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      user_wallets: {
        Row: {
          balance: number
          created_at: string | null
          credits: number
          id: string
          pending_commissions: number | null
          total_commissions: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string | null
          credits?: number
          id?: string
          pending_commissions?: number | null
          total_commissions?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string | null
          credits?: number
          id?: string
          pending_commissions?: number | null
          total_commissions?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      video_call_sessions: {
        Row: {
          conversation_id: string | null
          ended_at: string | null
          group_id: string | null
          id: string
          room_id: string
          started_at: string | null
          started_by: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          ended_at?: string | null
          group_id?: string | null
          id?: string
          room_id: string
          started_at?: string | null
          started_by: string
        }
        Update: {
          conversation_id?: string | null
          ended_at?: string | null
          group_id?: string | null
          id?: string
          room_id?: string
          started_at?: string | null
          started_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_call_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "private_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_call_sessions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      virtual_tryon_usage: {
        Row: {
          created_at: string
          credits_used: number
          custom_prompt: string | null
          id: string
          product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_used?: number
          custom_prompt?: string | null
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits_used?: number
          custom_prompt?: string | null
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: []
      }
      visitor_sessions: {
        Row: {
          converted_to_affiliate: boolean | null
          converted_to_user: boolean | null
          created_at: string
          first_visit_at: string
          id: string
          last_visit_at: string
          referral_source: string | null
          referral_user_id: string | null
          total_page_views: number
          user_id: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          converted_to_affiliate?: boolean | null
          converted_to_user?: boolean | null
          created_at?: string
          first_visit_at?: string
          id?: string
          last_visit_at?: string
          referral_source?: string | null
          referral_user_id?: string | null
          total_page_views?: number
          user_id?: string | null
          visitor_id: string
        }
        Update: {
          converted_to_affiliate?: boolean | null
          converted_to_user?: boolean | null
          created_at?: string
          first_visit_at?: string
          id?: string
          last_visit_at?: string
          referral_source?: string | null
          referral_user_id?: string | null
          total_page_views?: number
          user_id?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      warehouse_inventory: {
        Row: {
          cost_per_unit: number | null
          created_at: string | null
          expiry_date: string | null
          id: string
          location_id: string | null
          lot_number: string | null
          quantity: number
          received_at: string | null
          reserved_quantity: number
          serial_number: string | null
          sku_id: string
          state: Database["public"]["Enums"]["inventory_state"] | null
          updated_at: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          cost_per_unit?: number | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          location_id?: string | null
          lot_number?: string | null
          quantity?: number
          received_at?: string | null
          reserved_quantity?: number
          serial_number?: string | null
          sku_id: string
          state?: Database["public"]["Enums"]["inventory_state"] | null
          updated_at?: string | null
          warehouse_id: string
        }
        Update: {
          cost_per_unit?: number | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          location_id?: string | null
          lot_number?: string | null
          quantity?: number
          received_at?: string | null
          reserved_quantity?: number
          serial_number?: string | null
          sku_id?: string
          state?: Database["public"]["Enums"]["inventory_state"] | null
          updated_at?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_inventory_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_inventory_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_inventory_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_locations: {
        Row: {
          aisle: string | null
          bin: string | null
          created_at: string | null
          current_count: number | null
          id: string
          is_active: boolean | null
          is_pickable: boolean | null
          location_code: string
          location_type: string | null
          max_capacity: number | null
          shelf: string | null
          warehouse_id: string
          zone: string | null
        }
        ComputedFields: never
        Insert: {
          aisle?: string | null
          bin?: string | null
          created_at?: string | null
          current_count?: number | null
          id?: string
          is_active?: boolean | null
          is_pickable?: boolean | null
          location_code: string
          location_type?: string | null
          max_capacity?: number | null
          shelf?: string | null
          warehouse_id: string
          zone?: string | null
        }
        Update: {
          aisle?: string | null
          bin?: string | null
          created_at?: string | null
          current_count?: number | null
          id?: string
          is_active?: boolean | null
          is_pickable?: boolean | null
          location_code?: string
          location_type?: string | null
          max_capacity?: number | null
          shelf?: string | null
          warehouse_id?: string
          zone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_locations_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_return_items: {
        Row: {
          barcode_scanned: string | null
          condition: string | null
          created_at: string | null
          id: string
          is_restocked: boolean | null
          notes: string | null
          quantity: number
          restock_location_id: string | null
          return_id: string
          sku_id: string
        }
        ComputedFields: never
        Insert: {
          barcode_scanned?: string | null
          condition?: string | null
          created_at?: string | null
          id?: string
          is_restocked?: boolean | null
          notes?: string | null
          quantity: number
          restock_location_id?: string | null
          return_id: string
          sku_id: string
        }
        Update: {
          barcode_scanned?: string | null
          condition?: string | null
          created_at?: string | null
          id?: string
          is_restocked?: boolean | null
          notes?: string | null
          quantity?: number
          restock_location_id?: string | null
          return_id?: string
          sku_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_return_items_restock_location_id_fkey"
            columns: ["restock_location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_return_items_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "warehouse_returns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_return_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_returns: {
        Row: {
          condition: string | null
          created_at: string | null
          customer_id: string | null
          fulfillment_id: string | null
          id: string
          is_resellable: boolean | null
          notes: string | null
          order_id: string | null
          processed_at: string | null
          reason: string | null
          received_at: string | null
          received_by: string | null
          refund_amount: number | null
          return_number: string
          seller_id: string | null
          status: string | null
          updated_at: string | null
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          condition?: string | null
          created_at?: string | null
          customer_id?: string | null
          fulfillment_id?: string | null
          id?: string
          is_resellable?: boolean | null
          notes?: string | null
          order_id?: string | null
          processed_at?: string | null
          reason?: string | null
          received_at?: string | null
          received_by?: string | null
          refund_amount?: number | null
          return_number: string
          seller_id?: string | null
          status?: string | null
          updated_at?: string | null
          warehouse_id: string
        }
        Update: {
          condition?: string | null
          created_at?: string | null
          customer_id?: string | null
          fulfillment_id?: string | null
          id?: string
          is_resellable?: boolean | null
          notes?: string | null
          order_id?: string | null
          processed_at?: string | null
          reason?: string | null
          received_at?: string | null
          received_by?: string | null
          refund_amount?: number | null
          return_number?: string
          seller_id?: string | null
          status?: string | null
          updated_at?: string | null
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_returns_fulfillment_id_fkey"
            columns: ["fulfillment_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_returns_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_staff: {
        Row: {
          created_at: string | null
          hired_at: string | null
          id: string
          is_active: boolean | null
          role: Database["public"]["Enums"]["warehouse_role"]
          updated_at: string | null
          user_id: string
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hired_at?: string | null
          id?: string
          is_active?: boolean | null
          role?: Database["public"]["Enums"]["warehouse_role"]
          updated_at?: string | null
          user_id: string
          warehouse_id: string
        }
        Update: {
          created_at?: string | null
          hired_at?: string | null
          id?: string
          is_active?: boolean | null
          role?: Database["public"]["Enums"]["warehouse_role"]
          updated_at?: string | null
          user_id?: string
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_staff_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_transfer_items: {
        Row: {
          barcode_verified_dispatch: boolean | null
          barcode_verified_receive: boolean | null
          created_at: string | null
          from_location_id: string | null
          id: string
          lot_number: string | null
          quantity_dispatched: number | null
          quantity_received: number | null
          quantity_requested: number
          serial_number: string | null
          sku_id: string
          to_location_id: string | null
          transfer_id: string
        }
        ComputedFields: never
        Insert: {
          barcode_verified_dispatch?: boolean | null
          barcode_verified_receive?: boolean | null
          created_at?: string | null
          from_location_id?: string | null
          id?: string
          lot_number?: string | null
          quantity_dispatched?: number | null
          quantity_received?: number | null
          quantity_requested: number
          serial_number?: string | null
          sku_id: string
          to_location_id?: string | null
          transfer_id: string
        }
        Update: {
          barcode_verified_dispatch?: boolean | null
          barcode_verified_receive?: boolean | null
          created_at?: string | null
          from_location_id?: string | null
          id?: string
          lot_number?: string | null
          quantity_dispatched?: number | null
          quantity_received?: number | null
          quantity_requested?: number
          serial_number?: string | null
          sku_id?: string
          to_location_id?: string | null
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_transfer_items_from_location_id_fkey"
            columns: ["from_location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_transfer_items_sku_id_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "sku_master"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_transfer_items_to_location_id_fkey"
            columns: ["to_location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_transfer_items_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "warehouse_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_transfers: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          dispatched_at: string | null
          dispatched_by: string | null
          from_warehouse_id: string
          id: string
          notes: string | null
          received_at: string | null
          received_by: string | null
          requested_at: string | null
          requested_by: string | null
          status: Database["public"]["Enums"]["transfer_status"] | null
          to_warehouse_id: string
          transfer_number: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          from_warehouse_id: string
          id?: string
          notes?: string | null
          received_at?: string | null
          received_by?: string | null
          requested_at?: string | null
          requested_by?: string | null
          status?: Database["public"]["Enums"]["transfer_status"] | null
          to_warehouse_id: string
          transfer_number: string
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          from_warehouse_id?: string
          id?: string
          notes?: string | null
          received_at?: string | null
          received_by?: string | null
          requested_at?: string | null
          requested_by?: string | null
          status?: Database["public"]["Enums"]["transfer_status"] | null
          to_warehouse_id?: string
          transfer_number?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_transfers_from_warehouse_id_fkey"
            columns: ["from_warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_transfers_to_warehouse_id_fkey"
            columns: ["to_warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouses: {
        Row: {
          address: string | null
          capacity_units: number | null
          city: string | null
          code: string
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string | null
          current_units: number | null
          id: string
          is_active: boolean | null
          is_central: boolean | null
          latitude: number | null
          longitude: number | null
          manager_id: string | null
          name: string
          operating_hours: Json | null
          postal_code: string | null
          province: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          capacity_units?: number | null
          city?: string | null
          code: string
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          current_units?: number | null
          id?: string
          is_active?: boolean | null
          is_central?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_id?: string | null
          name: string
          operating_hours?: Json | null
          postal_code?: string | null
          province?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          capacity_units?: number | null
          city?: string | null
          code?: string
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          current_units?: number | null
          id?: string
          is_active?: boolean | null
          is_central?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_id?: string | null
          name?: string
          operating_hours?: Json | null
          postal_code?: string | null
          province?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      website_builder_plans: {
        Row: {
          created_at: string
          description: string | null
          features: Json | null
          id: string
          is_active: boolean | null
          leadership_commission_percent: number | null
          monthly_price: number
          name: string
          stairstep_commission_percent: number | null
          unilevel_commission_percent: number | null
          updated_at: string
          yearly_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean | null
          leadership_commission_percent?: number | null
          monthly_price?: number
          name: string
          stairstep_commission_percent?: number | null
          unilevel_commission_percent?: number | null
          updated_at?: string
          yearly_price?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean | null
          leadership_commission_percent?: number | null
          monthly_price?: number
          name?: string
          stairstep_commission_percent?: number | null
          unilevel_commission_percent?: number | null
          updated_at?: string
          yearly_price?: number
        }
        Relationships: []
      }
      website_builder_subscriptions: {
        Row: {
          amount_paid: number | null
          billing_cycle: string
          cancelled_at: string | null
          created_at: string
          current_period_end: string
          current_period_start: string
          id: string
          payment_method: string | null
          plan_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          billing_cycle: string
          cancelled_at?: string | null
          created_at?: string
          current_period_end: string
          current_period_start?: string
          id?: string
          payment_method?: string | null
          plan_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_paid?: number | null
          billing_cycle?: string
          cancelled_at?: string | null
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          payment_method?: string | null
          plan_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_builder_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "website_builder_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      whitelabel_features: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          feature_key: string
          feature_name: string
          id: string
          is_active: boolean | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          feature_key: string
          feature_name: string
          id?: string
          is_active?: boolean | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          feature_key?: string
          feature_name?: string
          id?: string
          is_active?: boolean | null
        }
        Relationships: []
      }
      whitelabel_subscriptions: {
        Row: {
          admin_notes: string | null
          amount_paid: number | null
          approved_at: string | null
          approved_by: string | null
          client_email: string
          client_id: string
          client_name: string
          company_name: string | null
          created_at: string | null
          custom_domain: string | null
          expires_at: string | null
          id: string
          payment_method: string | null
          payment_reference: string | null
          starts_at: string | null
          status: string | null
          tier_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount_paid?: number | null
          approved_at?: string | null
          approved_by?: string | null
          client_email: string
          client_id: string
          client_name: string
          company_name?: string | null
          created_at?: string | null
          custom_domain?: string | null
          expires_at?: string | null
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          starts_at?: string | null
          status?: string | null
          tier_id?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          amount_paid?: number | null
          approved_at?: string | null
          approved_by?: string | null
          client_email?: string
          client_id?: string
          client_name?: string
          company_name?: string | null
          created_at?: string | null
          custom_domain?: string | null
          expires_at?: string | null
          id?: string
          payment_method?: string | null
          payment_reference?: string | null
          starts_at?: string | null
          status?: string | null
          tier_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whitelabel_subscriptions_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "whitelabel_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      whitelabel_tiers: {
        Row: {
          api_access: boolean | null
          billing_cycle: string | null
          created_at: string | null
          custom_branding: boolean | null
          custom_domain: boolean | null
          description: string | null
          display_order: number | null
          features: Json | null
          id: string
          included_systems: string[] | null
          is_active: boolean | null
          max_products: number | null
          max_storage_gb: number | null
          max_users: number | null
          price_php: number
          priority_support: boolean | null
          tier_key: string
          tier_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          api_access?: boolean | null
          billing_cycle?: string | null
          created_at?: string | null
          custom_branding?: boolean | null
          custom_domain?: boolean | null
          description?: string | null
          display_order?: number | null
          features?: Json | null
          id?: string
          included_systems?: string[] | null
          is_active?: boolean | null
          max_products?: number | null
          max_storage_gb?: number | null
          max_users?: number | null
          price_php?: number
          priority_support?: boolean | null
          tier_key: string
          tier_name: string
          updated_at?: string | null
        }
        Update: {
          api_access?: boolean | null
          billing_cycle?: string | null
          created_at?: string | null
          custom_branding?: boolean | null
          custom_domain?: boolean | null
          description?: string | null
          display_order?: number | null
          features?: Json | null
          id?: string
          included_systems?: string[] | null
          is_active?: boolean | null
          max_products?: number | null
          max_storage_gb?: number | null
          max_users?: number | null
          price_php?: number
          priority_support?: boolean | null
          tier_key?: string
          tier_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      wishlist: {
        Row: {
          created_at: string | null
          id: string
          product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _feature_credit: {
        Args: {
          _amt: number
          _buyer: string
          _earner: string
          _key: string
          _kind: string
          _label: string
          _level: number
          _sale: string
        }
        Returns: undefined
      }
      _spend_points: {
        Args: { _amount: number; _currency: string; _uid: string; _why: string }
        Returns: undefined
      }
      add_subscription_credits: {
        Args: { p_credits: number; p_user_id: string }
        Returns: boolean
      }
      admin_review_live_pass: {
        Args: { _approve: boolean; _note?: string; _pass_id: string }
        Returns: undefined
      }
      ai_unlock_feature: { Args: { _feature_id: string }; Returns: number }
      approve_cash_deposit: {
        Args: { p_admin_id: string; p_request_id: string }
        Returns: boolean
      }
      award_teachers_resource_commission: {
        Args: { _resource_type: string }
        Returns: Json
      }
      binary_apply_purchase_volume:
        | {
            Args: { p_amount: number; p_purchase_id: string; p_user_id: string }
            Returns: Json
          }
        | { Args: { p_amount: number; p_user_id: string }; Returns: Json }
      calculate_ad_priority_score: {
        Args: {
          p_boost_multiplier: number
          p_budget: number
          p_ctr: number
          p_daily_budget: number
          p_impressions_delivered: number
          p_impressions_target: number
        }
        Returns: number
      }
      calculate_player_level: { Args: { total_xp: number }; Returns: number }
      can_access_category_level: {
        Args: { p_category_id: string; p_level: number; p_user_id: string }
        Returns: boolean
      }
      can_access_level: {
        Args: { p_level: number; p_user_id: string }
        Returns: boolean
      }
      can_become_seller: { Args: { p_user_id: string }; Returns: boolean }
      can_create_ads: { Args: { user_id_param: string }; Returns: boolean }
      can_go_live: { Args: { _user_id: string }; Returns: boolean }
      can_view_binary_network: {
        Args: { _node_id: string; _requester: string }
        Returns: boolean
      }
      cancel_aspn_enrollment: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      check_affiliate_eligibility: {
        Args: { user_id_param: string }
        Returns: Json
      }
      check_and_update_affiliate_rank: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      check_aspn_abuse: {
        Args: { p_user_id: string }
        Returns: {
          confidence: number
          flag_type: string
          severity: string
        }[]
      }
      check_daily_ad_views_completed: {
        Args: { p_user_id: string }
        Returns: Json
      }
      check_level5_bonus: { Args: { player_id: string }; Returns: undefined }
      check_marketplace_eligibility: {
        Args: { user_uuid: string }
        Returns: boolean
      }
      claim_level_prize: {
        Args: { _level: number; _user_id: string }
        Returns: Json
      }
      clean_ai_cache: { Args: Record<PropertyKey, never>; Returns: undefined }
      convert_ai_credits_to_cash: {
        Args: {
          p_ai_credit_amount: number
          p_cash_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_ai_credits_to_diamonds: {
        Args: {
          p_ai_credit_amount: number
          p_diamonds_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_ai_credits_to_game_credits: {
        Args: {
          p_ai_credit_amount: number
          p_game_credits_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_cash_to_credits: {
        Args: {
          p_cash_amount: number
          p_credits_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_cash_to_diamonds: {
        Args: {
          p_cash_amount: number
          p_diamonds_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_credits_to_cash: {
        Args: {
          p_cash_to_receive: number
          p_credit_amount: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_credits_to_diamonds: {
        Args: {
          p_credit_amount: number
          p_diamonds_to_receive: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_diamonds_to_cash: {
        Args: {
          p_cash_to_receive: number
          p_diamond_amount: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_diamonds_to_credits: {
        Args: {
          p_credits_to_receive: number
          p_diamond_amount: number
          p_user_id: string
        }
        Returns: Json
      }
      convert_earnings_to_diamonds: { Args: { _amount: number }; Returns: Json }
      convert_gems_to_diamonds: {
        Args: { p_gem_amount: number; p_user_id: string }
        Returns: Json
      }
      count_sponsor_direct_referrals: {
        Args: { _sponsor_user_id: string }
        Returns: number
      }
      deduct_cash_balance: {
        Args: {
          p_amount: number
          p_description: string
          p_reference_id: string
          p_reference_type: string
          p_user_id: string
        }
        Returns: boolean
      }
      deduct_subscription_credits: {
        Args: { p_credits: number; p_user_id: string }
        Returns: boolean
      }
      deduct_user_credits: {
        Args: { p_amount: number; p_service_type?: string; p_user_id: string }
        Returns: boolean
      }
      deduct_wrong_answer_penalty: {
        Args: { p_category_id: string; p_user_id: string }
        Returns: undefined
      }
      distribute_ad_revenue: {
        Args: { p_ad_id: string; p_seller_id: string; p_total_amount: number }
        Returns: undefined
      }
      distribute_beesmate_premium_commission: {
        Args: {
          p_amount: number
          p_subscription_id: string
          p_tier_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      distribute_leadership_breakaway: {
        Args: {
          p_order_id?: string
          p_purchase_id?: string
          p_sales_amount: number
          p_seller_id: string
        }
        Returns: undefined
      }
      distribute_multivendor_commissions: {
        Args: {
          p_buyer_id: string
          p_final_price: number
          p_order_id: string
          p_product_id: string
        }
        Returns: undefined
      }
      distribute_network_diamonds: {
        Args: { p_amount: number; p_buyer_id: string; p_purchase_id: string }
        Returns: undefined
      }
      distribute_purchase_commissions: {
        Args: {
          amount_param: number
          buyer_id: string
          purchase_id_param: string
        }
        Returns: undefined
      }
      distribute_sponsored_listing_commissions: {
        Args: { p_amount: number; p_sponsored_listing_id: string }
        Returns: undefined
      }
      distribute_sponsored_listing_revenue: {
        Args: { p_amount: number; p_listing_id: string }
        Returns: undefined
      }
      distribute_stair_step_commissions:
        | {
            Args: {
              p_amount: number
              p_buyer_id: string
              p_is_credit_purchase?: boolean
              p_purchase_id: string
            }
            Returns: undefined
          }
        | {
            Args: {
              amount_param: number
              buyer_id: string
              is_credit_purchase?: boolean
              purchase_id_param: string
            }
            Returns: undefined
          }
      distribute_universal_commission: {
        Args: {
          p_amount: number
          p_buyer_id: string
          p_seller_id?: string
          p_source_id?: string
          p_source_type: string
        }
        Returns: Json
      }
      freeze_aspn_user: {
        Args: { p_reason: string; p_user_id: string }
        Returns: undefined
      }
      generate_aspn_sales_points: {
        Args: {
          p_amount: number
          p_source_id: string
          p_source_type: string
          p_user_id: string
        }
        Returns: undefined
      }
      generate_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_tracking_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_ai_subscription_type: { Args: { p_user_id: string }; Returns: string }
      get_platform_profit_summary: { Args: { _days?: number }; Returns: Json }
      get_public_traction: { Args: Record<PropertyKey, never>; Returns: Json }
      get_referral_count: { Args: { p_user_id: string }; Returns: number }
      get_sales_analytics_aggregated: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_shop_seller_order_ids: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
        }[]
      }
      get_store_support_user_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_supplier_id: { Args: { _user_id: string }; Returns: string }
      get_unlocked_categories_count: {
        Args: { p_user_id: string }
        Returns: number
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      graduate_aspn_user: { Args: { p_user_id: string }; Returns: undefined }
      has_active_ai_subscription: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      has_courier_role: {
        Args: {
          _role: Database["public"]["Enums"]["courier_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      increment_credits: {
        Args: { amount: number; user_id: string }
        Returns: undefined
      }
      increment_link_clicks: { Args: { p_short_code: string }; Returns: string }
      is_admin:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { _user_id: string }; Returns: boolean }
      is_courier_admin: { Args: { _user_id: string }; Returns: boolean }
      is_group_admin: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_member: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      is_public_group: { Args: { _group_id: string }; Returns: boolean }
      is_supplier: { Args: { _user_id: string }; Returns: boolean }
      is_warehouse_manager: {
        Args: { _warehouse_id: string }
        Returns: boolean
      }
      is_warehouse_staff: { Args: { _warehouse_id: string }; Returns: boolean }
      live_buy_pass_points: {
        Args: { _currency: string; _plan_code: string }
        Returns: string
      }
      live_buy_pass_wallet: { Args: { _plan_code: string }; Returns: string }
      live_clear_expired_promos: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      live_create_order: {
        Args: {
          _address: string
          _method: string
          _name: string
          _phone: string
          _product_id: string
          _qty: number
          _stream_id: string
        }
        Returns: Json
      }
      live_create_pending_pass: {
        Args: { _plan_code: string }
        Returns: string
      }
      live_end_expired: { Args: Record<PropertyKey, never>; Returns: number }
      live_extend_points: {
        Args: { _currency: string; _hours: number; _stream_id: string }
        Returns: string
      }
      live_extend_wallet: {
        Args: { _hours: number; _stream_id: string }
        Returns: string
      }
      live_mark_order_paid: { Args: { _order_id: string }; Returns: undefined }
      live_mark_pass_paid: { Args: { _pass_id: string }; Returns: undefined }
      live_my_entitlements: { Args: Record<PropertyKey, never>; Returns: Json }
      live_pay_with_wallet: { Args: { _order_id: string }; Returns: Json }
      live_promote: {
        Args: { _method: string; _package_code: string; _stream_id: string }
        Returns: string
      }
      live_start_session: {
        Args: { _description?: string; _plan_code: string; _title: string }
        Returns: string
      }
      live_submit_manual_pass: {
        Args: { _plan_code: string; _proof_url: string; _reference: string }
        Returns: string
      }
      live_viewer_join: { Args: { _stream_id: string }; Returns: undefined }
      live_viewer_leave: { Args: { _stream_id: string }; Returns: undefined }
      place_user_in_binary_network: {
        Args: { _sponsor_user_id: string; _user_id: string }
        Returns: string
      }
      process_monthly_rank_reversion: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      process_seller_referrer_commission: {
        Args: {
          p_amount: number
          p_order_id: string
          p_seller_id: string
          p_source_type: string
        }
        Returns: boolean
      }
      process_upline_transfer: {
        Args: {
          p_admin_id: string
          p_admin_notes?: string
          p_approve: boolean
          p_request_id: string
        }
        Returns: Json
      }
      promote_product: {
        Args: {
          p_bid_amount: number
          p_campaign_name: string
          p_daily_budget: number
          p_placements: string[]
          p_product_id: string
          p_seller_id: string
          p_total_budget: number
        }
        Returns: string
      }
      record_feature_sale: {
        Args: {
          _amount: number
          _feature_key: string
          _method: string
          _source_id: string
          _user_id: string
        }
        Returns: string
      }
      release_my_seller_earnings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reverse_aspn_on_refund: {
        Args: { p_reason?: string; p_source_id: string; p_source_type: string }
        Returns: undefined
      }
      transfer_wallet_balance: {
        Args: {
          p_amount: number
          p_note?: string
          p_pin: string
          p_recipient_username: string
          p_sender_id: string
        }
        Returns: Json
      }
      unlock_category: {
        Args: { p_category_id: string; p_user_id: string }
        Returns: Json
      }
      update_affiliate_monthly_sales: {
        Args: { p_amount: number; p_is_personal?: boolean; p_user_id: string }
        Returns: undefined
      }
      update_credits: {
        Args: { amount: number; user_id: string }
        Returns: undefined
      }
      update_treasure_wallet: {
        Args: { p_diamonds?: number; p_gems?: number; p_user_id: string }
        Returns: undefined
      }
      user_meets_earning_requirements: {
        Args: { p_user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "supplier"
      cod_status:
        | "pending"
        | "collected"
        | "turned_over"
        | "reconciled"
        | "credited"
        | "refunded"
      courier_role:
        | "courier_admin"
        | "hub_manager"
        | "hub_staff"
        | "courier_rider"
        | "seller"
      fulfillment_status:
        | "pending"
        | "picking"
        | "picked"
        | "packing"
        | "packed"
        | "shipped"
        | "delivered"
        | "cancelled"
      inventory_state:
        | "available"
        | "reserved"
        | "in_transit"
        | "damaged"
        | "returned"
        | "quarantine"
      marketplace_category:
        | "property_sale"
        | "vehicle_sale"
        | "secondhand_items"
        | "property_rent"
        | "room_rent"
        | "hotel_staycation"
      marketplace_listing_status:
        | "active"
        | "pending"
        | "sold"
        | "rented"
        | "expired"
        | "deleted"
      order_status:
        | "pending"
        | "processing"
        | "in_transit"
        | "delivered"
        | "cancelled"
      po_status:
        | "draft"
        | "pending"
        | "confirmed"
        | "partial"
        | "received"
        | "cancelled"
      product_variant_type: "size" | "color" | "weight"
      shipment_status:
        | "draft"
        | "created"
        | "pickup_scheduled"
        | "pickup_assigned"
        | "picked_up"
        | "at_origin_hub"
        | "sorting"
        | "in_transit"
        | "at_destination_hub"
        | "out_for_delivery"
        | "delivery_attempted"
        | "delivered"
        | "failed_delivery"
        | "returning"
        | "returned_to_sender"
        | "lost"
        | "damaged"
        | "cancelled"
      transfer_status:
        | "pending"
        | "approved"
        | "dispatched"
        | "in_transit"
        | "received"
        | "cancelled"
      warehouse_role: "admin" | "manager" | "staff"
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
    Enums: {
      app_role: ["admin", "user", "supplier"],
      cod_status: [
        "pending",
        "collected",
        "turned_over",
        "reconciled",
        "credited",
        "refunded",
      ],
      courier_role: [
        "courier_admin",
        "hub_manager",
        "hub_staff",
        "courier_rider",
        "seller",
      ],
      fulfillment_status: [
        "pending",
        "picking",
        "picked",
        "packing",
        "packed",
        "shipped",
        "delivered",
        "cancelled",
      ],
      inventory_state: [
        "available",
        "reserved",
        "in_transit",
        "damaged",
        "returned",
        "quarantine",
      ],
      marketplace_category: [
        "property_sale",
        "vehicle_sale",
        "secondhand_items",
        "property_rent",
        "room_rent",
        "hotel_staycation",
      ],
      marketplace_listing_status: [
        "active",
        "pending",
        "sold",
        "rented",
        "expired",
        "deleted",
      ],
      order_status: [
        "pending",
        "processing",
        "in_transit",
        "delivered",
        "cancelled",
      ],
      po_status: [
        "draft",
        "pending",
        "confirmed",
        "partial",
        "received",
        "cancelled",
      ],
      product_variant_type: ["size", "color", "weight"],
      shipment_status: [
        "draft",
        "created",
        "pickup_scheduled",
        "pickup_assigned",
        "picked_up",
        "at_origin_hub",
        "sorting",
        "in_transit",
        "at_destination_hub",
        "out_for_delivery",
        "delivery_attempted",
        "delivered",
        "failed_delivery",
        "returning",
        "returned_to_sender",
        "lost",
        "damaged",
        "cancelled",
      ],
      transfer_status: [
        "pending",
        "approved",
        "dispatched",
        "in_transit",
        "received",
        "cancelled",
      ],
      warehouse_role: ["admin", "manager", "staff"],
    },
  },
} as const
