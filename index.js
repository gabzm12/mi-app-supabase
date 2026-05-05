import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tqbegweawszlszrhdzur.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxYmVnd2Vhd3N6bHN6cmhkenVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NDM4MzgsImV4cCI6MjA5MzUxOTgzOH0.scxVZ6cMYjyrukg6X0oVFPp5JofcChfgDI19mYExECA'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  console.log('Datos:', data)
  console.log('Error:', error)
}

obtenerEstudiantes()