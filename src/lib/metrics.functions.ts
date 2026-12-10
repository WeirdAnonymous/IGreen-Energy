import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
export const eventSchema = z.object({
  event_type: z.enum(["visit", "connection_view", "interest", "quiz_result"]),
  connection: z.enum(["green", "solar", "placas", "livre", "mob", "seguros", "telecom", "aqua"]).nullable(),
  source: z.enum(["direct", "qr"]),
});
export const recordEvent = createServerFn({ method: "POST" })
  .inputValidator(eventSchema)
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];
    if (!key || !url) return { ok: false };
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
            headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });
    const { error } = await client.from("interest_events").insert(data);
    return { ok: !error };
  });
