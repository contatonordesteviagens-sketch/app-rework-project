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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_events: {
        Row: {
          created_at: string | null
          event_type: string
          id: string
          user_id: string | null
          xp_gained: number | null
        }
        Insert: {
          created_at?: string | null
          event_type: string
          id?: string
          user_id?: string | null
          xp_gained?: number | null
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: string
          user_id?: string | null
          xp_gained?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string | null
          id: string
          last_message_at: string | null
          participant_1: string
          participant_2: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          participant_1: string
          participant_2: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          participant_1?: string
          participant_2?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          user_id: string
        }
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
            foreignKeyName: "favorites_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string | null
          id: string
          read: boolean | null
          sender_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string | null
          id?: string
          read?: boolean | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string | null
          id?: string
          read?: boolean | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          budget: number | null
          category: Database["public"]["Enums"]["service_category"]
          created_at: string | null
          description: string
          id: string
          instagram_handle: string | null
          is_highlighted: boolean | null
          location: string | null
          price_max: number | null
          price_min: number | null
          ranking: number | null
          rating: number | null
          title: string | null
          type: Database["public"]["Enums"]["post_type"]
          updated_at: string | null
          user_id: string
          years_experience: number | null
        }
        Insert: {
          budget?: number | null
          category: Database["public"]["Enums"]["service_category"]
          created_at?: string | null
          description: string
          id?: string
          instagram_handle?: string | null
          is_highlighted?: boolean | null
          location?: string | null
          price_max?: number | null
          price_min?: number | null
          ranking?: number | null
          rating?: number | null
          title?: string | null
          type: Database["public"]["Enums"]["post_type"]
          updated_at?: string | null
          user_id: string
          years_experience?: number | null
        }
        Update: {
          budget?: number | null
          category?: Database["public"]["Enums"]["service_category"]
          created_at?: string | null
          description?: string
          id?: string
          instagram_handle?: string | null
          is_highlighted?: boolean | null
          location?: string | null
          price_max?: number | null
          price_min?: number | null
          ranking?: number | null
          rating?: number | null
          title?: string | null
          type?: Database["public"]["Enums"]["post_type"]
          updated_at?: string | null
          user_id?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar: string | null
          bio: string | null
          category_emojis: Json | null
          completed_projects: number | null
          created_at: string | null
          credits: number
          id: string
          instagram_handle: string | null
          level: number | null
          location: string | null
          name: string
          profile_views: number | null
          rating: number | null
          type: Database["public"]["Enums"]["user_type"]
          updated_at: string | null
          user_id: string
          username: string
          verified: boolean | null
          whatsapp: string | null
          whatsapp_clicks: number | null
          xp: number | null
        }
        Insert: {
          avatar?: string | null
          bio?: string | null
          category_emojis?: Json | null
          completed_projects?: number | null
          created_at?: string | null
          credits?: number
          id?: string
          instagram_handle?: string | null
          level?: number | null
          location?: string | null
          name: string
          profile_views?: number | null
          rating?: number | null
          type?: Database["public"]["Enums"]["user_type"]
          updated_at?: string | null
          user_id: string
          username: string
          verified?: boolean | null
          whatsapp?: string | null
          whatsapp_clicks?: number | null
          xp?: number | null
        }
        Update: {
          avatar?: string | null
          bio?: string | null
          category_emojis?: Json | null
          completed_projects?: number | null
          created_at?: string | null
          credits?: number
          id?: string
          instagram_handle?: string | null
          level?: number | null
          location?: string | null
          name?: string
          profile_views?: number | null
          rating?: number | null
          type?: Database["public"]["Enums"]["user_type"]
          updated_at?: string | null
          user_id?: string
          username?: string
          verified?: boolean | null
          whatsapp?: string | null
          whatsapp_clicks?: number | null
          xp?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_xp: {
        Args: { event_name: string; user_id_input: string; xp_amount: number }
        Returns: undefined
      }
      get_top_professionals: {
        Args: { limit_count?: number }
        Returns: {
          level: number
          name: string
          profile_emoji: string
          score: number
          user_id: string
          username: string
          verified: boolean
        }[]
      }
      track_event: {
        Args: { event_type: string; target_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      post_type: "SERVICE" | "OPPORTUNITY"
      service_category:
        | "VIDEO_EDITOR"
        | "TRAFFIC_MANAGER"
        | "COPYWRITER"
        | "WRITER"
        | "INFLUENCER"
        | "UGC"
        | "AI_AUTOMATION"
        | "SOCIAL_MEDIA"
        | "SAC_20"
        | "GOOGLE_ADS"
        | "EMAIL_MARKETING"
        | "DESIGN_GRAPHIC"
        | "SITES_LP"
        | "APP_DEV"
        | "DIGITAL_ANALYTICS"
      user_type: "PROFESSIONAL" | "CLIENT"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      post_type: ["SERVICE", "OPPORTUNITY"],
      service_category: [
        "VIDEO_EDITOR",
        "TRAFFIC_MANAGER",
        "COPYWRITER",
        "WRITER",
        "INFLUENCER",
        "UGC",
        "AI_AUTOMATION",
        "SOCIAL_MEDIA",
        "SAC_20",
        "GOOGLE_ADS",
        "EMAIL_MARKETING",
        "DESIGN_GRAPHIC",
        "SITES_LP",
        "APP_DEV",
        "DIGITAL_ANALYTICS",
      ],
      user_type: ["PROFESSIONAL", "CLIENT"],
    },
  },
} as const
