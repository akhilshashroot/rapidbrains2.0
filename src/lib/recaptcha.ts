/** Google reCAPTCHA v2 invisible, one for all forms of a page. The CRM backend checks the tokens. */
const SITE_KEY = process.env.NEXT_PUBLIC_INVISIBLE_RECAPTCHA_SITEKEY ?? "";
const HIDE_BADGE = process.env.NEXT_PUBLIC_INVISIBLE_RECAPTCHA_BADGEHIDE === "true";

const CHECK_FAILED =
  "We couldn’t run the security check. Please check your connection, turn off any content blocker and try again.";

type Recaptcha = {
  ready: (callback: () => void) => void;
  render: (element: HTMLElement, options: Record<string, unknown>) => number;
  execute: (widget: number) => void;
  reset: (widget: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Recaptcha;
  }
}

let widget: Promise<number> | null = null;
/** The form that waits for a token. */
let waiting: { resolve: (token: string) => void; reject: (error: Error) => void } | null = null;

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.onload = () => window.grecaptcha!.ready(resolve);
    script.onerror = () => {
      script.remove();
      reject(new Error("reCAPTCHA could not be loaded"));
    };
    document.head.appendChild(script);
  });
}

async function createWidget(): Promise<number> {
  if (!SITE_KEY) throw new Error("NEXT_PUBLIC_INVISIBLE_RECAPTCHA_SITEKEY is not set");
  await loadScript();
  if (HIDE_BADGE) {
    const style = document.head.appendChild(document.createElement("style"));
    style.textContent = ".grecaptcha-badge{visibility:hidden}";
  }
  return window.grecaptcha!.render(document.body.appendChild(document.createElement("div")), {
    sitekey: SITE_KEY,
    size: "invisible",
    badge: "bottomright",
    callback: (token: string) => waiting?.resolve(token),
    "error-callback": () => waiting?.reject(new Error(CHECK_FAILED)),
  });
}

/** Loads the check ahead of time, so that it is ready when the visitor sends the form. */
export function prepareRecaptcha(): Promise<number> {
  widget ??= createWidget().catch((error) => {
    console.error(error);
    widget = null; // the next call tries again
    throw new Error(CHECK_FAILED);
  });
  return widget;
}

/**
 * Google's token, at once or after the visitor solved a challenge; an error has a message for the
 * visitor. Never answers when the visitor closes the challenge: call it again on the next try.
 */
export async function getRecaptchaToken(): Promise<string> {
  const id = await prepareRecaptcha();
  return new Promise((resolve, reject) => {
    waiting = { resolve, reject };
    window.grecaptcha!.reset(id); // a token works once
    window.grecaptcha!.execute(id);
  });
}
