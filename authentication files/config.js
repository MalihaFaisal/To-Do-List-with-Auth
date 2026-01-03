// import { createClient } from '@supabase/supabase-js' //this is wrong link 

//this is correct link
import { createClient } from 'https://esm.sh/@supabase/supabase-js'


let url = 'https://xwfrvxexsrfdelbhmqez.supabase.co'
let key = 'sb_publishable_XHlyX6H-9IlpU8gY4lhOrQ_cy3JDs45'

const supabase = createClient(url, key)

// console.log(supabase);
export default supabase
