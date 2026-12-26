"use client";

import * as React from "react";

type UseCopyToClipboardOptions = {
  /** How long `copied` stays true, in milliseconds. 2000 by default. */
  timeout?: number;
};

/**
 * Copies text to the clipboard. `copied` is true for a moment after a copy, to show a check. `copy`
 * resolves to whether it worked.
 */
function useCopyToClipboard({ timeout = 2000 }: UseCopyToClipboardOptions = {}) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = React.useCallback(
    async (text: string): Promise<boolean> => {
      let ok = true;
      try {
        // The clipboard is missing outside HTTPS, and the browser can refuse the write.
        await navigator.clipboard.writeText(text);
      } catch {
        ok = false;
      }
      clearTimeout(timer.current);
      setCopied(ok);
      if (ok) timer.current = setTimeout(() => setCopied(false), timeout);
      return ok;
    },
    [timeout],
  );

  return { copied, copy };
}

export { type UseCopyToClipboardOptions, useCopyToClipboard };
