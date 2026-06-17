import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-DfnFyk78.js
function createSupabaseClient() {
  return createClient(
    "https://ifpidxsvlawqsacrclmr.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmcGlkeHN2bGF3cXNhY3JjbG1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1OTM3NDEsImV4cCI6MjA5NzE2OTc0MX0.NNSUlmPPb1mW4UCBPp_sxX9ytkTuu3hgf5oDKli6G1s",
    {
      auth: {
        storage: typeof window !== "undefined" ? localStorage : void 0,
        persistSession: true,
        autoRefreshToken: true,
      },
    },
  );
}
var _supabase;
var supabase = new Proxy(
  {},
  {
    get(_, prop, receiver) {
      if (!_supabase) _supabase = createSupabaseClient();
      return Reflect.get(_supabase, prop, receiver);
    },
  },
);
//#endregion
export { supabase as t };
