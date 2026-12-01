import { useEffect, useState, type FormEvent } from "react";
import { bizbrainApiUrl } from "@/lib/api";

type Comment = { id: string; name: string; body: string; reply: string | null };

export default function JournalComments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const endpoint = `/api/sites/woman-of-taste/blog/${encodeURIComponent(slug)}`;

  useEffect(() => {
    const controller = new AbortController();
    fetch(bizbrainApiUrl(`${endpoint}/comments`), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => { if (!controller.signal.aborted) setComments(data.comments || []); })
      .catch(() => { if (!controller.signal.aborted) setError("Comments are temporarily unavailable."); });
    const seenKey = `wot-journal-view:${slug}`;
    try {
      if (!sessionStorage.getItem(seenKey)) {
        sessionStorage.setItem(seenKey, "1");
        void fetch(bizbrainApiUrl(`${endpoint}/views`), { method: "POST", keepalive: true })
          .then((response) => { if (!response.ok) sessionStorage.removeItem(seenKey); })
          .catch(() => sessionStorage.removeItem(seenKey));
      }
    } catch {
      // Skip optional view tracking when storage is unavailable.
    }
    return () => controller.abort();
  }, [endpoint, slug]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setNotice("");
    setError("");
    try {
      const response = await fetch(bizbrainApiUrl(`${endpoint}/comments`), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, body }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Your comment could not be submitted.");
      }
      setBody("");
      setNotice("Thanks for your comment. It will appear after review.");
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Your comment could not be submitted.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section aria-label="Journal comments" className="mt-12 border-t border-[hsl(35,15%,85%)] pt-8">
      <h2 className="font-serif text-2xl text-[hsl(225,50%,22%)]">Comments</h2>
      <div className="my-6 space-y-4">
        {comments.map((comment) => (
          <article key={comment.id} className="rounded-xl border border-[hsl(35,15%,85%)] p-4">
            <p className="font-semibold">{comment.name}</p>
            <p className="whitespace-pre-wrap break-words">{comment.body}</p>
            {comment.reply && <div className="mt-3 border-l-2 border-[hsl(38,45%,60%)] pl-3">
              <p className="font-semibold">Woman of Taste</p>
              <p className="whitespace-pre-wrap break-words">{comment.reply}</p>
            </div>}
          </article>
        ))}
      </div>
      <form className="space-y-3" onSubmit={(event) => void submit(event)}>
        <label className="block">Name<input required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="mt-1 block w-full rounded border bg-white p-2" /></label>
        <label className="block">Comment<textarea required maxLength={1200} rows={4} value={body} onChange={(event) => setBody(event.target.value)} className="mt-1 block w-full rounded border bg-white p-2" /></label>
        <button type="submit" disabled={sending} className="rounded-full bg-[hsl(225,50%,22%)] px-5 py-2 text-white">{sending ? "Submitting…" : "Submit comment"}</button>
      </form>
      {notice && <p className="mt-3" role="status">{notice}</p>}
      {error && <p className="mt-3" role="alert">{error}</p>}
    </section>
  );
}
