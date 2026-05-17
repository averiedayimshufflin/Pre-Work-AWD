import { createClient } from '@supabase/supabase-js'
const URL = 'https://qeaaulihclelkfkocvxj.supabase.co'
const API_KEY = 'sb_publishable_Mtq3w0kwyF8RKh1vUimh4w_tX57yQsz'
const supabase = createClient(URL, API_KEY)
export default supabase
