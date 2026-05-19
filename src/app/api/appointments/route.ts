import { createClient } from '@supabase/supabase-js';

// Helper function to create Supabase client lazily
function getSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );
}

function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabaseClient();
    const body = await request.json();

    const {
      specialty_id,
      specialty_name,
      professional_id,
      professional_name,
      appointment_date,
      appointment_time,
      patient_name,
      patient_lastname,
      patient_dni,
      patient_phone,
      patient_email,
      patient_address,
      patient_city,
      patient_birthdate,
      is_new_patient,
      medical_observations,
      health_insurance,
      insurance_plan,
      affiliate_number,
    } = body;

    // Validar campos requeridos
    if (!specialty_id || !professional_id || !appointment_date || !appointment_time ||
        !patient_name || !patient_lastname || !patient_dni || !patient_phone || !patient_email) {
      return Response.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Generar código de confirmación
    const confirmationCode = generateConfirmationCode();

    // Insertar el turno en la base de datos
    const { data, error } = await supabase
      .from('appointments')
      .insert({
        specialty_id,
        specialty_name,
        professional_id,
        professional_name,
        appointment_date,
        appointment_time,
        patient_name,
        patient_lastname,
        patient_dni,
        patient_phone,
        patient_email,
        patient_address: patient_address || null,
        patient_city: patient_city || null,
        patient_birthdate: patient_birthdate || null,
        is_new_patient,
        medical_observations: medical_observations || null,
        health_insurance: health_insurance || 'Particular',
        insurance_plan: insurance_plan || null,
        affiliate_number: affiliate_number || null,
        status: 'pending',
        confirmation_code: confirmationCode,
      })
      .select()
      .single();

    if (error) {
      console.error('Error al guardar turno:', error);
      return Response.json(
        { error: 'Error al guardar el turno' },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      appointment: data,
      confirmationCode,
    });

  } catch (error) {
    console.error('Error en API:', error);
    return Response.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return Response.json(
        { error: 'Error al obtener turnos' },
        { status: 500 }
      );
    }

    return Response.json({ appointments: data });

  } catch (error) {
    console.error('Error en API:', error);
    return Response.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
