interface ServerErrorInput {
  source: string;
  error: unknown;
  path?: string;
  method?:
...
  signal: AbortSignal.timeout(3000),
    });
  } catch {
    return;
  }
}