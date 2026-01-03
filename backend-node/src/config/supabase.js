import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// The Supabase client allows us to verify the user's identity
export const supabase = createClient(supabaseUrl, supabaseKey);