"use client";

import { useState, useCallback, useRef, useEffect } from "react";

/**
 * Shared clipboard copy hook with auto-clearing visual confirmation key.
 */
export function useCopyFeedback(resetDelayMs: number = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copyText = useCallback(
    async (text: string, key: string = "default"): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setCopiedKey((curr) => (curr === key ? null : curr));
        }, resetDelayMs);
        return true;
      } catch {
        return false;
      }
    },
    [resetDelayMs]
  );

  return { copiedKey, copyText };
}
