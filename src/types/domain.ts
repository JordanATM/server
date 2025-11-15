

export interface Engineer {
    id: string;
    name: string;
    email: string;
    role?: string | null;
    active: boolean;
    created_at: boolean;
}

export type ShiftType = 'morning' | 'afternoon' | 'night';

export interface Shift {
    id: string;
    engineer_id: string;
    date: string; // YYYY-MM-DD (lo devuelve Supabase como string)
    shift_type: ShiftType;
    notes?: string | null;
    created_at: string;
}