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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      albuns: {
        Row: {
          criado_em: string
          criado_por: string | null
          data: string
          evento_id: string | null
          id: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          criado_por?: string | null
          data: string
          evento_id?: string | null
          id?: string
          titulo: string
        }
        Update: {
          criado_em?: string
          criado_por?: string | null
          data?: string
          evento_id?: string | null
          id?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "albuns_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "albuns_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos: {
        Row: {
          autor_id: string | null
          corpo: string
          fixado: boolean
          id: string
          publicado_em: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          corpo: string
          fixado?: boolean
          id?: string
          publicado_em?: string
          titulo: string
        }
        Update: {
          autor_id?: string | null
          corpo?: string
          fixado?: boolean
          id?: string
          publicado_em?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "avisos_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      cargos: {
        Row: {
          eh_admin: boolean
          id: number
          nivel: number
          nome: string
          pode_publicar: boolean
        }
        ComputedFields: never
        Insert: {
          eh_admin?: boolean
          id?: never
          nivel?: number
          nome: string
          pode_publicar?: boolean
        }
        Update: {
          eh_admin?: boolean
          id?: never
          nivel?: number
          nome?: string
          pode_publicar?: boolean
        }
        Relationships: []
      }
      categorias: {
        Row: {
          id: number
          nome: string
          ordem: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          nome: string
          ordem?: number
          slug: string
        }
        Update: {
          id?: never
          nome?: string
          ordem?: number
          slug?: string
        }
        Relationships: []
      }
      conteudos: {
        Row: {
          atualizado_em: string
          autor_id: string | null
          campos: NonNullable<Json>
          capa_chave: string | null
          categoria_id: number
          corpo: Json | null
          corpo_texto: string | null
          criado_em: string
          id: string
          nivel: number
          resumo: string | null
          status: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          autor_id?: string | null
          campos?: NonNullable<Json>
          capa_chave?: string | null
          categoria_id: number
          corpo?: Json | null
          corpo_texto?: string | null
          criado_em?: string
          id?: string
          nivel?: number
          resumo?: string | null
          status?: string
          titulo: string
        }
        Update: {
          atualizado_em?: string
          autor_id?: string | null
          campos?: NonNullable<Json>
          capa_chave?: string | null
          categoria_id?: number
          corpo?: Json | null
          corpo_texto?: string | null
          criado_em?: string
          id?: string
          nivel?: number
          resumo?: string | null
          status?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "conteudos_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conteudos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          criado_em: string
          criado_por: string | null
          descricao: string | null
          fim: string | null
          id: string
          inicio: string
          local: string | null
          publico: boolean
          tipo: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          fim?: string | null
          id?: string
          inicio: string
          local?: string | null
          publico?: boolean
          tipo: string
          titulo: string
        }
        Update: {
          criado_em?: string
          criado_por?: string | null
          descricao?: string | null
          fim?: string | null
          id?: string
          inicio?: string
          local?: string | null
          publico?: boolean
          tipo?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      fotos: {
        Row: {
          album_id: string
          altura: number | null
          chave_exibicao: string
          chave_original: string
          chave_thumb: string
          criado_em: string
          enviado_por: string | null
          id: string
          largura: number | null
          nome_arquivo: string
          tamanho_original: number | null
        }
        ComputedFields: never
        Insert: {
          album_id: string
          altura?: number | null
          chave_exibicao: string
          chave_original: string
          chave_thumb: string
          criado_em?: string
          enviado_por?: string | null
          id: string
          largura?: number | null
          nome_arquivo: string
          tamanho_original?: number | null
        }
        Update: {
          album_id?: string
          altura?: number | null
          chave_exibicao?: string
          chave_original?: string
          chave_thumb?: string
          criado_em?: string
          enviado_por?: string | null
          id?: string
          largura?: number | null
          nome_arquivo?: string
          tamanho_original?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fotos_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "albuns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fotos_enviado_por_fkey"
            columns: ["enviado_por"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      inscricoes_push: {
        Row: {
          auth: string
          criado_em: string
          endpoint: string
          id: string
          p256dh: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          criado_em?: string
          endpoint: string
          id?: string
          p256dh: string
          usuario_id?: string
        }
        Update: {
          auth?: string
          criado_em?: string
          endpoint?: string
          id?: string
          p256dh?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inscricoes_push_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      perfis: {
        Row: {
          cargo_id: number | null
          consentiu_em: string | null
          criado_em: string
          email: string
          id: string
          nome: string
          status: string
        }
        ComputedFields: never
        Insert: {
          cargo_id?: number | null
          consentiu_em?: string | null
          criado_em?: string
          email?: string
          id: string
          nome?: string
          status?: string
        }
        Update: {
          cargo_id?: number | null
          consentiu_em?: string | null
          criado_em?: string
          email?: string
          id?: string
          nome?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "perfis_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      definir_membro: {
        Args: { p_cargo: number; p_status: string; p_usuario: string }
        Returns: undefined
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
