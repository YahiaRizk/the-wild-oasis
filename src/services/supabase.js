import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://cjigooijpkhgaxilsuoa.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqaWdvb2lqcGtoZ2F4aWxzdW9hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2NzQxNDksImV4cCI6MjEwNjI1MDE0OX0.kjMl3Yv94IMmUt7cG6qmU2vACxwk3wb910BrYWqrS7I";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
