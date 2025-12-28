import { supabase } from "@/lib/supabase/client";

export default async function TestSupabase() {
  const { data } = await supabase.auth.getSession();

  return (
    <main className="p-8">
      <h1 className="text-xl font-bold">Supabase Connected ✅</h1>
      <pre className="mt-4 text-sm">{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
