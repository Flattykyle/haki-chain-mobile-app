// supabase.js
import { createClient } from '@supabase/supabase-js';

// 🚨 REPLACE THESE WITH YOUR ACTUAL VALUES FROM SUPABASE
const SUPABASE_URL = 'https://ccvxavyywyiobnrgtxsf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjdnhhdnl5d3lpb2Jucmd0eHNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODI1NTIsImV4cCI6MjA3Nzk1ODU1Mn0.uMWu2a3cj1IqkD36DuJM17q3N5OkQbkedXHPBv-N1mA';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);