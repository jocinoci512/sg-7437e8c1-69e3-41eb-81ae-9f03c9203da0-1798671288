interface ServerErrorInput {
  source: string;
  error: unknown;
  path?: string;
  method?: string;
  digest?: string;
  context?: Record<string, unknown>;
}

function toError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }
  if (typeof error === "string") {
    return new Error(error);
  }
  if (error && typeof error === "object" && "message" in error && typeof (error as { message: unknown }).message === "string") {
    return new Error((error as { message: string }).message);
  }
  try {
    return new Error(JSON.stringify(error));
  } catch {
    return new Error("Unknown error");
  }
}

export async function logServerError({ source, error, path, method, digest, context }: ServerErrorInput): Promise<void> {
  const err = toError(error);
  console.error(
    "[server-error]",
    JSON.stringify({ source, message: err.message, path: path ?? null, method: method ?? null, digest: digest ?? null })
  );

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return;
  }

  try {
    await fetch(url + "/rest/v1/rpc/log_server_error", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_source: source,
        p_message: err.message,
        p_path: path ?? null,
        p_method: method ?? null,
        p_digest: digest ?? null,
        p_stack: err.stack ?? null,
        p_context: context ?? null,
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    return;
  }
}