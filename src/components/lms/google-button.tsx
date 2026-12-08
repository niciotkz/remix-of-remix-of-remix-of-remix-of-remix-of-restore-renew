import { useEffect, useRef } from "react";

// Google Identity Services: Google draws its own button and hands back a signed ID token,
// which the server checks. The script is loaded once, on the pages that show the button.
const SCRIPT = "https://accounts.google.com/gsi/client";

type GoogleId = {
  initialize: (options: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    ux_mode?: "popup";
    context?: "signin" | "signup";
  }) => void;
  renderButton: (
    element: HTMLElement,
    options: {
      type: "standard";
      theme: "outline" | "filled_black";
      size: "large";
      text: "signin_with" | "signup_with" | "continue_with";
      shape: "pill" | "rectangular";
      width: number;
      locale: string;
    },
  ) => void;
};

type WithGoogle = typeof window & { google?: { accounts?: { id?: GoogleId } } };

let loading: Promise<GoogleId> | null = null;

function loadGoogle(): Promise<GoogleId> {
  const ready = (window as WithGoogle).google?.accounts?.id;
  if (ready) return Promise.resolve(ready);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => {
      const id = (window as WithGoogle).google?.accounts?.id;
      if (id) resolve(id);
      else reject(new Error("Google Identity Services did not load"));
    };
    script.onerror = () => {
      loading = null;
      reject(new Error("Google Identity Services did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

export function GoogleButton({
  clientId,
  locale,
  mode,
  onCredential,
  onError,
}: {
  clientId: string;
  locale: string;
  mode: "signin" | "signup";
  onCredential: (credential: string) => void;
  onError: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  // The latest handlers, so the button is drawn once and still calls the current ones.
  const handlers = useRef({ onCredential, onError });
  handlers.current = { onCredential, onError };

  useEffect(() => {
    let cancelled = false;
    loadGoogle()
      .then((google) => {
        const element = box.current;
        if (cancelled || !element) return;
        google.initialize({
          client_id: clientId,
          ux_mode: "popup",
          context: mode,
          callback: ({ credential }) => {
            if (credential) handlers.current.onCredential(credential);
            else handlers.current.onError();
          },
        });
        element.replaceChildren();
        google.renderButton(element, {
          type: "standard",
          theme: document.documentElement.classList.contains("dark") ? "filled_black" : "outline",
          size: "large",
          text: mode === "signup" ? "signup_with" : "signin_with",
          shape: "pill",
          // Google takes a width in pixels, at most 400.
          width: Math.min(400, Math.round(element.clientWidth) || 320),
          locale,
        });
      })
      .catch(() => {
        if (!cancelled) handlers.current.onError();
      });
    return () => {
      cancelled = true;
    };
  }, [clientId, locale, mode]);

  return <div ref={box} className="flex min-h-11 w-full justify-center" />;
}

export function OrDivider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
