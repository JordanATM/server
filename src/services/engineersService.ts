import { supabase } from '../supabaseClient';
import { Engineer } from '../types/domain';

export interface CreateEngineerInput {
    name: string;
    email: string;
    role?: string;
    active?: boolean;
}

export interface UpdateEngineerInput {
    name?: string;
    email?: string;
    role?: string;
    active?: boolean; 
}

export async function listEngineers(): Promise<Engineer[]>{
    const {data, error} = await supabase
        .from('engineers')
        .select('*')
        .order('created_at', {ascending: true});
    
    if(error){
        console.error('Error listEngineers:', error);
        throw new Error('Error al obtener los ingenieros');
    }

    return data as Engineer[];
}

export async function getEngineerById(id: string): Promise<Engineer | null> {
    const {data, error} = await supabase
        .from('engineers')
        .select('*')
        .eq('id', id)
        .maybeSingle();
    
    if(error){
        console.error('Error getEngineerById', error);
        throw new Error('Error al obtener los ingenieros');
    }

    return data as Engineer | null;
}

export async function createEngineer(input: CreateEngineerInput): Promise<Engineer> {
    const {name, email, role, active = true} = input;

    const {data, error} = await supabase
        .from('engineers')
        .insert([{name, email, role, active}])
        .select('*')
        .single()
    
    if(error){
        console.error('Error createEngineer', error);
        throw new Error('Error al crear el ingeniero');
    }

    return data as Engineer;
}

export async function updateEngineer(id: string, input: UpdateEngineerInput): Promise<Engineer> {
    const {data, error} = await supabase
        .from('engineers')
        .update(input)
        .eq('id', id)
        .select('*')
        .single();

    if(error){
        console.error('Error updateEngineer', error);
        throw new Error('Error al actualizar el ingeniero')
    }

    return data as Engineer;
}

export async function deleteEngineer(id: string): Promise<void>{
    const {error} = await supabase
        .from('engineers')
        .delete()
        .eq('id', id);
    
    if(error){
        console.error('Error deleteEngineer', error);
        throw new Error('Error al eliminar el ingeniero');
    }
}