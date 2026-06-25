export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      attendance: {
        Row: {
          breakfast_status: Database["public"]["Enums"]["attendance_status"];
          created_at: string;
          date: string;
          dinner_status: Database["public"]["Enums"]["attendance_status"];
          id: string;
          lunch_status: Database["public"]["Enums"]["attendance_status"];
          member_id: string;
          remarks: string | null;
          updated_at: string;
        };
        Insert: {
          breakfast_status?: Database["public"]["Enums"]["attendance_status"];
          created_at?: string;
          date: string;
          dinner_status?: Database["public"]["Enums"]["attendance_status"];
          id?: string;
          lunch_status?: Database["public"]["Enums"]["attendance_status"];
          member_id: string;
          remarks?: string | null;
          updated_at?: string;
        };
        Update: {
          breakfast_status?: Database["public"]["Enums"]["attendance_status"];
          created_at?: string;
          date?: string;
          dinner_status?: Database["public"]["Enums"]["attendance_status"];
          id?: string;
          lunch_status?: Database["public"]["Enums"]["attendance_status"];
          member_id?: string;
          remarks?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "attendance_member_id_fkey";
            columns: ["member_id"];
            isOneToOne: false;
            referencedRelation: "members";
            referencedColumns: ["id"];
          },
        ];
      };
      members: {
        Row: {
          created_at: string;
          id: string;
          join_date: string;
          meal_plan: Database["public"]["Enums"]["meal_plan"];
          member_code: string | null;
          mobile: string;
          name: string;
          room_number: string;
          aadhar_number: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          join_date?: string;
          meal_plan?: Database["public"]["Enums"]["meal_plan"];
          member_code?: string | null;
          mobile: string;
          name: string;
          room_number: string;
          aadhar_number?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          join_date?: string;
          meal_plan?: Database["public"]["Enums"]["meal_plan"];
          member_code?: string | null;
          mobile?: string;
          name?: string;
          room_number?: string;
          aadhar_number?: string | null;
        };
        Relationships: [];
      };
      bills: {
        Row: {
          breakfast_days: number;
          breakfast_rate: number;
          created_at: string;
          dinner_days: number;
          dinner_rate: number;
          id: string;
          lunch_days: number;
          lunch_rate: number;
          member_id: string;
          month: string;
          status: string;
          total_amount: number;
          updated_at: string;
        };
        Insert: {
          breakfast_days?: number;
          breakfast_rate?: number;
          created_at?: string;
          dinner_days?: number;
          dinner_rate?: number;
          id?: string;
          lunch_days?: number;
          lunch_rate?: number;
          member_id: string;
          month: string;
          status?: string;
          total_amount?: number;
          updated_at?: string;
        };
        Update: {
          breakfast_days?: number;
          breakfast_rate?: number;
          created_at?: string;
          dinner_days?: number;
          dinner_rate?: number;
          id?: string;
          lunch_days?: number;
          lunch_rate?: number;
          member_id?: string;
          month?: string;
          status?: string;
          total_amount?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bills_member_id_fkey";
            columns: ["member_id"];
            isOneToOne: false;
            referencedRelation: "members";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      attendance_status: "present" | "absent" | "not_marked";
      meal_plan:
        | "breakfast"
        | "lunch"
        | "dinner"
        | "both"
        | "breakfast_lunch"
        | "breakfast_dinner"
        | "all";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      attendance_status: ["present", "absent", "not_marked"],
      meal_plan: [
        "breakfast",
        "lunch",
        "dinner",
        "both",
        "breakfast_lunch",
        "breakfast_dinner",
        "all",
      ],
    },
  },
} as const;
