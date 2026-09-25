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
      addresses: {
        Row: {
          apelido: string | null
          bairro: string
          cep: string
          cidade: string
          complemento: string | null
          created_at: string
          endereco: string
          estado: string
          id: string
          numero: string
          principal: boolean
          user_id: string
        }
        Insert: {
          apelido?: string | null
          bairro: string
          cep: string
          cidade: string
          complemento?: string | null
          created_at?: string
          endereco: string
          estado: string
          id?: string
          numero: string
          principal?: boolean
          user_id: string
        }
        Update: {
          apelido?: string | null
          bairro?: string
          cep?: string
          cidade?: string
          complemento?: string | null
          created_at?: string
          endereco?: string
          estado?: string
          id?: string
          numero?: string
          principal?: boolean
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          acao: string
          created_at: string
          detalhes: Json | null
          entidade: string | null
          entidade_id: string | null
          id: string
          user_id: string | null
        }
        Insert: {
          acao: string
          created_at?: string
          detalhes?: Json | null
          entidade?: string | null
          entidade_id?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          detalhes?: Json | null
          entidade?: string | null
          entidade_id?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          ativo: boolean
          id: string
          image_key: string | null
          nome: string
          ordem: number
          parent_id: string | null
          slug: string
        }
        Insert: {
          ativo?: boolean
          id?: string
          image_key?: string | null
          nome: string
          ordem?: number
          parent_id?: string | null
          slug: string
        }
        Update: {
          ativo?: boolean
          id?: string
          image_key?: string | null
          nome?: string
          ordem?: number
          parent_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_entries: {
        Row: {
          categoria: string | null
          created_at: string
          descricao: string
          id: string
          observacao: string | null
          pago_em: string | null
          status: string
          tipo: string
          updated_at: string
          valor: number
          vencimento: string
        }
        Insert: {
          categoria?: string | null
          created_at?: string
          descricao: string
          id?: string
          observacao?: string | null
          pago_em?: string | null
          status?: string
          tipo: string
          updated_at?: string
          valor: number
          vencimento?: string
        }
        Update: {
          categoria?: string | null
          created_at?: string
          descricao?: string
          id?: string
          observacao?: string | null
          pago_em?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
          vencimento?: string
        }
        Relationships: []
      }
      integrations: {
        Row: {
          ativo: boolean
          canal: string
          id: string
          nome: string
          status: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          canal: string
          id?: string
          nome: string
          status?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          canal?: string
          id?: string
          nome?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      inventory: {
        Row: {
          minimo: number
          product_id: string
          quantidade: number
          reservado: number
          updated_at: string
        }
        Insert: {
          minimo?: number
          product_id: string
          quantidade?: number
          reservado?: number
          updated_at?: string
        }
        Update: {
          minimo?: number
          product_id?: string
          quantidade?: number
          reservado?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          id: string
          nome: string
          order_id: string
          preco_unit: number
          product_id: string | null
          quantidade: number
          sku: string
        }
        Insert: {
          id?: string
          nome: string
          order_id: string
          preco_unit: number
          product_id?: string | null
          quantidade: number
          sku: string
        }
        Update: {
          id?: string
          nome?: string
          order_id?: string
          preco_unit?: number
          product_id?: string | null
          quantidade?: number
          sku?: string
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
        ]
      }
      order_status_history: {
        Row: {
          created_at: string
          id: string
          order_id: string
          status: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          status: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          status?: string
          user_id?: string | null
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
          bairro: string
          canal: string
          cep: string
          cidade: string
          complemento: string | null
          created_at: string
          documento: string
          email: string
          endereco: string
          entrega: string
          estado: string
          forma_pagamento: string
          frete: number | null
          id: string
          nome: string
          numero: number
          numero_end: string
          status: string
          subtotal: number
          telefone: string
          total: number
          user_id: string
        }
        Insert: {
          bairro: string
          canal?: string
          cep: string
          cidade: string
          complemento?: string | null
          created_at?: string
          documento: string
          email: string
          endereco: string
          entrega?: string
          estado: string
          forma_pagamento: string
          frete?: number | null
          id?: string
          nome: string
          numero?: number
          numero_end: string
          status?: string
          subtotal: number
          telefone: string
          total: number
          user_id: string
        }
        Update: {
          bairro?: string
          canal?: string
          cep?: string
          cidade?: string
          complemento?: string | null
          created_at?: string
          documento?: string
          email?: string
          endereco?: string
          entrega?: string
          estado?: string
          forma_pagamento?: string
          frete?: number | null
          id?: string
          nome?: string
          numero?: number
          numero_end?: string
          status?: string
          subtotal?: number
          telefone?: string
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          acabamento: string | null
          category_id: string | null
          comprimento_cm: number | null
          cor: string | null
          created_at: string
          descricao: string | null
          disponivel_loja: boolean
          enviar_marketplaces: boolean
          espessura_cm: number | null
          exibir_institucional: boolean
          id: string
          image_key: string | null
          material: string | null
          nome: string
          padrao: string | null
          peso_kg: number | null
          preco: number | null
          profundidade_cm: number | null
          sku: string
          slug: string
          status: string
          subcategory_id: string | null
          updated_at: string
        }
        Insert: {
          acabamento?: string | null
          category_id?: string | null
          comprimento_cm?: number | null
          cor?: string | null
          created_at?: string
          descricao?: string | null
          disponivel_loja?: boolean
          enviar_marketplaces?: boolean
          espessura_cm?: number | null
          exibir_institucional?: boolean
          id?: string
          image_key?: string | null
          material?: string | null
          nome: string
          padrao?: string | null
          peso_kg?: number | null
          preco?: number | null
          profundidade_cm?: number | null
          sku: string
          slug: string
          status?: string
          subcategory_id?: string | null
          updated_at?: string
        }
        Update: {
          acabamento?: string | null
          category_id?: string | null
          comprimento_cm?: number | null
          cor?: string | null
          created_at?: string
          descricao?: string | null
          disponivel_loja?: boolean
          enviar_marketplaces?: boolean
          espessura_cm?: number | null
          exibir_institucional?: boolean
          id?: string
          image_key?: string | null
          material?: string | null
          nome?: string
          padrao?: string | null
          peso_kg?: number | null
          preco?: number | null
          profundidade_cm?: number | null
          sku?: string
          slug?: string
          status?: string
          subcategory_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_subcategory_id_fkey"
            columns: ["subcategory_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          documento: string | null
          email: string | null
          id: string
          nome: string | null
          telefone: string | null
        }
        Insert: {
          created_at?: string
          documento?: string | null
          email?: string | null
          id: string
          nome?: string | null
          telefone?: string | null
        }
        Update: {
          created_at?: string
          documento?: string | null
          email?: string | null
          id?: string
          nome?: string | null
          telefone?: string | null
        }
        Relationships: []
      }
      quote_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          mensagem: string
          nome: string
          status: string
          telefone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          mensagem: string
          nome: string
          status?: string
          telefone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          mensagem?: string
          nome?: string
          status?: string
          telefone?: string | null
        }
        Relationships: []
      }
      settings: {
        Row: {
          key: string
          value: Json
        }
        Insert: {
          key: string
          value?: Json
        }
        Update: {
          key?: string
          value?: Json
        }
        Relationships: []
      }
      stock_movements: {
        Row: {
          created_at: string
          delta: number
          id: string
          motivo: string
          order_id: string | null
          product_id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          delta: number
          id?: string
          motivo: string
          order_id?: string | null
          product_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          delta?: number
          id?: string
          motivo?: string
          order_id?: string | null
          product_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      place_order: { Args: { _cliente: Json; _items: Json }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
