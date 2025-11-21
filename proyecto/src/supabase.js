// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://ceqcvejwwbfewumsyyqp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlcWN2ZWp3d2JmZXd1bXN5eXFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDgyMjAsImV4cCI6MjA3OTI4NDIyMH0.TM9LUJKGprFqRBF1xP8jFquGMBwhuRGi4XJYyeCKSFI';
export const supabase = createClient(supabaseUrl, supabaseKey);