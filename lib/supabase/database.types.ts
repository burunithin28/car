export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          phone: string | null;
          state: string | null;
          city: string | null;
          address: string | null;
          created_at: string | null;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          state?: string | null;
          city?: string | null;
          address?: string | null;
          created_at?: string | null;
        };
        Update: {
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          state?: string | null;
          city?: string | null;
          address?: string | null;
        };
      };
    };
  };
};
