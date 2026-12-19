import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
...
    console.log(`  [${issue.type}] ${issue.slug}: ${issue.detail}`);
  }
  console.log("");
}

run();