// Client-side helper for Web3Forms (https://web3forms.com).
// The access key is public by design (Web3Forms keys only allow sending
// to the inbox they were created for), so it lives in NEXT_PUBLIC_WEB3FORMS_KEY.

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type SubmitResult = { ok: true } | { ok: false; message: string };

export async function submitToWeb3Forms(
  form: HTMLFormElement,
  extra: { subject: string; from_name?: string },
): Promise<SubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      message:
        "The form is not connected yet. Add NEXT_PUBLIC_WEB3FORMS_KEY to .env.local and restart the dev server.",
    };
  }

  const data = new FormData(form);

  // Honeypot: real people never tick the hidden "botcheck" box.
  if (data.get("botcheck")) return { ok: true };
  data.delete("botcheck");

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: extra.subject,
    from_name: extra.from_name ?? "AIC MUJ website",
  };
  data.forEach((value, key) => {
    if (typeof value === "string") payload[key] = value;
  });

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (res.ok && json.success) return { ok: true };
    return { ok: false, message: json.message || "The form could not be sent." };
  } catch {
    return { ok: false, message: "Network error. Check your connection and try again." };
  }
}
