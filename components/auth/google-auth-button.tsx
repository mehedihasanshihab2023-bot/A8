"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { Modal } from "@/components/ui/modal";
import type { User } from "@/types";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            options: Record<string, unknown>,
          ) => void;
        };
      };
    };
  }
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.95-2.91l-3.88-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.18 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

export function GoogleAuthButton({
  label,
  onSuccess,
  onError,
}: {
  label: string;
  onSuccess: (user: User) => void;
  onError: (message: string) => void;
}) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false);

  const handleCredential = useCallback(
    async (response: { credential: string }) => {
      setLoading(true);
      try {
        const data = await apiRequest<{ user: User }>("/auth/google", {
          method: "POST",
          body: JSON.stringify({ credential: response.credential }),
        });
        toast.success("Google sign-in successful. Welcome to StudioSpace.");
        onSuccess(data.user);
      } catch (error) {
        const message = getErrorMessage(error);
        toast.error(message);
        onError(message);
      } finally {
        setLoading(false);
      }
    },
    [onError, onSuccess],
  );

  useEffect(() => {
    if (!clientId) return;

    const existing = document.getElementById("google-identity-script");
    if (existing) {
      setScriptReady(true);
      return;
    }

    const script = document.createElement("script");
    script.id = "google-identity-script";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setScriptReady(true);
    document.head.appendChild(script);
  }, [clientId]);

  useEffect(() => {
    if (!clientId || !scriptReady) return;
    const google = window.google;
    const container = containerRef.current;
    if (!google || !container) return;

    google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredential,
    });
    container.innerHTML = "";
    google.accounts.id.renderButton(container, {
      type: "standard",
      theme: resolvedTheme === "light" ? "outline" : "filled_black",
      size: "large",
      shape: "pill",
      text: "continue_with",
      logo_alignment: "left",
      width: 360,
    });
  }, [clientId, handleCredential, resolvedTheme, scriptReady]);

  if (clientId) {
    return (
      <div className="space-y-2">
        <div
          ref={containerRef}
          className="flex min-h-11 w-full items-center justify-center overflow-hidden rounded-full [&>div]:w-full [&_iframe]:!w-full"
        />
        {loading && (
          <p className="flex items-center justify-center gap-2 text-xs text-muted">
            <Loader2 className="size-3.5 animate-spin" />
            Verifying your Google account…
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setExplainOpen(true)}
        className="btn btn-outline w-full border-line-strong bg-surface"
      >
        <GoogleGlyph />
        {label}
      </button>

      <Modal
        open={explainOpen}
        onClose={() => setExplainOpen(false)}
        title="Google sign-in is not configured yet"
        description="This deployment has no Google client ID wired to the frontend. Email and password sign-in works right now — use the demo credentials below."
        size="sm"
      >
        <div className="rounded-xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted">
          To enable Google sign-in, set{" "}
          <code className="rounded bg-background px-1.5 py-0.5 text-xs font-bold text-brand">
            NEXT_PUBLIC_GOOGLE_CLIENT_ID
          </code>{" "}
          to the same client ID configured on the StudioSpace API, then redeploy.
        </div>
        <button
          type="button"
          onClick={() => setExplainOpen(false)}
          className="btn btn-primary mt-5 w-full"
        >
          Use email instead
        </button>
      </Modal>
    </>
  );
}
