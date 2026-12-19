import type { Instrumentation } from "next";

export function register(): void {
  return;
}

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const { logServerError } = await import("./lib/serverLogger");
  const error = err as Error & { digest?: string };
  await logServerError({
    source: "request:" + context.routeType,
    error,
    path: request.path,
    method: request.method,
    digest: error.digest,
    context: { routerKind: context.routerKind, routePath: context.routePath },
  });
};