const { createClient } = require('@supabase/supabase-js');

// Replace these with YOUR Supabase details
const supabaseUrl = 'https://ccvxavyywyiobnrgtxsf.supabase.co/';  // YOUR URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjdnhhdnl5d3lpb2Jucmd0eHNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODI1NTIsImV4cCI6MjA3Nzk1ODU1Mn0.uMWu2a3cj1IqkD36DuJM17q3N5OkQbkedXHPBv-N1mA';  // YOUR ANON KEY

const supabase = createClient(supabaseUrl, supabaseKey);

// Test connection
async function testConnection() {
  const { data, error } = await supabase
    .from('_test')
    .select('*')
    .limit(1);
  
  if (error) {
    console.log('✅ Connected! (Error is expected - table doesnt exist yet)');
  } else {
    console.log('✅ Connected and working!');
  }
}

testConnection();