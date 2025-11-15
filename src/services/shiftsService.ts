// src/services/shiftsService.ts
import { supabase } from '../supabaseClient';
import { Shift, ShiftType } from '../types/domain';

export interface CreateShiftInput {
  engineer_id: string;
  date: string;       // 'YYYY-MM-DD'
  shift_type: ShiftType;
  notes?: string;
}

export interface UpdateShiftInput {
  engineer_id?: string;
  date?: string;
  shift_type?: ShiftType;
  notes?: string | null;
}

export interface ListShiftsFilters {
  fromDate?: string;       // 'YYYY-MM-DD'
  toDate?: string;         // 'YYYY-MM-DD'
  engineer_id?: string;
}

export async function listShifts(filters: ListShiftsFilters = {}): Promise<Shift[]> {
  let query = supabase
    .from('shifts')
    .select('*')
    .order('date', { ascending: true });

  if (filters.engineer_id) {
    query = query.eq('engineer_id', filters.engineer_id);
  }

  if (filters.fromDate) {
    query = query.gte('date', filters.fromDate);
  }

  if (filters.toDate) {
    query = query.lte('date', filters.toDate);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error listShifts:', error);
    throw new Error('Error al obtener los turnos');
  }

  return data as Shift[];
}

export async function getShiftById(id: string): Promise<Shift | null> {
  const { data, error } = await supabase
    .from('shifts')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error getShiftById:', error);
    throw new Error('Error al obtener el turno');
  }

  return data as Shift | null;
}

export async function createShift(input: CreateShiftInput): Promise<Shift> {
  const { engineer_id, date, shift_type, notes } = input;

  const { data, error } = await supabase
    .from('shifts')
    .insert([{ engineer_id, date, shift_type, notes }])
    .select('*')
    .single();

  if (error) {
    console.error('Error createShift:', error);
    throw new Error('Error al crear el turno');
  }

  return data as Shift;
}

export async function updateShift(id: string, input: UpdateShiftInput): Promise<Shift> {
  const { data, error } = await supabase
    .from('shifts')
    .update(input)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    console.error('Error updateShift:', error);
    throw new Error('Error al actualizar el turno');
  }

  return data as Shift;
}

export async function deleteShift(id: string): Promise<void> {
  const { error } = await supabase
    .from('shifts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleteShift:', error);
    throw new Error('Error al eliminar el turno');
  }
}
