import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const buildClient = () => createBrowserClient(supabaseUrl!, supabaseKey!);
let browserClient: ReturnType<typeof buildClient> | undefined;

export const createClient = () => {
  browserClient ??= buildClient();
  return browserClient;
};
