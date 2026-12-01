import { useState, type FormEvent } from "react";
import { bizbrainApiUrl } from "@/lib/api";

export default function ChatLeadForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const fields = new FormData(event.currentTarget);
    setSending(true);
    setError("");
    try {
      const response = await fetch(bizbrainApiUrl("/api/sites/woman-of-taste/leads"), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"), email: fields.get("email"), message: fields.get("message"),
          consent: fields.get("consent") === "on", source: "chat",
        }),
      });
      if (!response.ok) throw new Error("We could not send your message. Please try again.");
      setSent(true);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "We could not send your message.");
    } finally {
      setSending(false);
    }
  }

  if (sent) return <p role="status" className="px-4 py-2 text-sm">Your message has reached the Woman of Taste team.</p>;
  return (
    <div className="px-4 py-2 text-sm">
      <button type="button" className="underline" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close enquiry form" : "Ask the team to contact me"}</button>
      {open && <form className="mt-2 space-y-2" onSubmit={(event) => void submit(event)}>
        <label className="block">Name<input name="name" required maxLength={160} className="block w-full rounded border p-1" /></label>
        <label className="block">Email<input name="email" type="email" required maxLength={254} className="block w-full rounded border p-1" /></label>
        <label className="block">Message<textarea name="message" required rows={2} maxLength={4000} className="block w-full rounded border p-1" /></label>
        <label className="flex gap-2"><input name="consent" type="checkbox" required /> You can contact me about this enquiry.</label>
        <button type="submit" disabled={sending} className="rounded bg-[hsl(225,50%,22%)] px-3 py-1 text-white">{sending ? "Sending…" : "Send enquiry"}</button>
        {error && <p role="alert">{error}</p>}
      </form>}
    </div>
  );
}
