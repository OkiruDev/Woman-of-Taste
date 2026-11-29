import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { bizbrainApiUrl } from "@/lib/api";
import {
  questionnaireFor,
  type QuestionnaireQuestion,
  type ServiceQuestionnaire,
} from "@/data/serviceQuestionnaires";
import servicePages from "@/data/servicePages.json";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  answers: Record<string, string>;
}

const inputClass =
  "w-full rounded-xl border border-[hsl(35,15%,84%)] bg-white px-4 py-3 font-sans text-sm text-[hsl(225,50%,20%)] placeholder:text-[hsl(28,12%,58%)] focus:border-[hsl(38,45%,52%)] focus:outline-none focus:ring-2 focus:ring-[hsl(38,45%,60%)]/25";
const labelClass =
  "mb-2 block font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-[hsl(38,45%,38%)]";

function QuestionField({
  question,
  value,
  onChange,
}: {
  question: QuestionnaireQuestion;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = `question-${question.label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {question.label}
      </label>
      {question.type === "select" ? (
        <select id={id} className={inputClass} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select an option</option>
          {question.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : question.type === "textarea" ? (
        <textarea
          id={id}
          rows={3}
          className={inputClass}
          placeholder={question.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          id={id}
          type="text"
          className={inputClass}
          placeholder={question.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {question.hint && (
        <p className="mt-2 font-sans text-xs leading-relaxed text-[hsl(28,16%,45%)]">{question.hint}</p>
      )}
    </div>
  );
}

export default function ServiceEnquiry() {
  const params = useParams<{ slug: string }>();
  const config = questionnaireFor(params.slug);
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", message: "", answers: {} });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!config) {
    return (
      <Layout title="Service enquiry not found">
        <div className="min-h-screen bg-[hsl(40,25%,96%)] pt-32 pb-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h1 className="font-serif text-4xl text-[hsl(225,50%,22%)] mb-4">Service enquiry not found</h1>
            <p className="font-sans text-sm text-[hsl(28,18%,26%)] mb-8">
              That enquiry page does not exist. Choose a service below and we will take it from there.
            </p>
            <Link href="/services" className="wot-cta wot-cta-gold">
              View all services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const activeConfig: ServiceQuestionnaire = config;
  const page = servicePages.pages[activeConfig.slug as keyof typeof servicePages.pages];
  const canonical = `https://www.womanoftaste.co.za/services/${activeConfig.slug}/enquire`;

  function setField(field: "name" | "email" | "phone" | "message", value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setAnswer(label: string, value: string) {
    setForm((prev) => ({ ...prev, answers: { ...prev.answers, [label]: value } }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please add your name and a valid email address so we can set up the meeting.");
      return;
    }

    const answers: Record<string, string> = {};
    for (const question of activeConfig.questions) {
      const value = (form.answers[question.label] ?? "").trim();
      if (value) answers[question.label] = value;
    }

    setLoading(true);
    try {
      const response = await fetch(bizbrainApiUrl("/api/service-enquiries"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: activeConfig.slug,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
          answers,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "We could not send your enquiry. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("We could not send your enquiry right now. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout title={activeConfig.name}>
      <Helmet>
        <title>{activeConfig.name} Enquiry | Woman of Taste</title>
        <meta
          name="description"
          content={`Enquire about ${activeConfig.name.toLowerCase()} with Woman of Taste. Share as much or as little as you like; a short answer is enough to set up a meeting.`}
        />
        <meta property="og:title" content={`${activeConfig.name} Enquiry | Woman of Taste`} />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <section className="relative overflow-hidden bg-[hsl(225,50%,22%)] pt-28 pb-16">
        <AnimatedBackground />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-12">
          <Link href={`/services/${activeConfig.slug}`}>
            <button className="mb-8 flex items-center gap-2 font-sans text-sm text-[hsl(40,25%,75%)] transition-colors hover:text-[hsl(38,45%,65%)]">
              <ArrowLeft size={14} /> Back to {activeConfig.name.toLowerCase()}
            </button>
          </Link>
          <span className="mb-4 block font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,45%,65%)]">
            {activeConfig.eyebrow}
          </span>
          <h1 className="font-serif text-4xl font-light leading-tight text-[hsl(40,25%,96%)] sm:text-5xl">
            Let&apos;s set up a meeting.
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[hsl(40,20%,84%)]">
            {activeConfig.intro}
          </p>
        </div>
      </section>

      <section className="bg-[hsl(40,25%,96%)] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <h2 className="font-serif text-3xl font-light text-[hsl(225,50%,22%)] mb-5">What happens next</h2>
            <ol className="space-y-5">
              {[
                "Send the short form. Your name and email are enough.",
                "We reply to confirm a meeting time and ask any missing questions.",
                "In the meeting we agree the scope, timing and a separate quote if work is needed.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[hsl(38,45%,60%)]/20 font-serif text-sm text-[hsl(225,50%,28%)]">
                    {index + 1}
                  </span>
                  <p className="font-sans text-sm leading-relaxed text-[hsl(28,18%,26%)]">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9 rounded-2xl border border-[hsl(35,15%,84%)] bg-[hsl(40,30%,99%)] p-6">
              <p className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(38,45%,40%)] mb-2">
                Good to know
              </p>
              <p className="font-sans text-sm leading-relaxed text-[hsl(28,18%,26%)]">{activeConfig.meetingNote}</p>
              {page?.pricing?.amount && (
                <p className="mt-3 font-sans text-sm text-[hsl(225,50%,28%)]">
                  From <strong>{page.pricing.amount}</strong> {page.pricing.per}.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-[hsl(35,15%,88%)] bg-[hsl(40,30%,98%)] p-7 shadow-sm sm:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle size={42} strokeWidth={1.4} className="mx-auto mb-5 text-[hsl(38,45%,45%)]" />
                <h2 className="font-serif text-3xl font-light text-[hsl(225,50%,22%)] mb-3">Thank you, {form.name.split(" ")[0]}.</h2>
                <p className="mx-auto max-w-lg font-sans text-sm leading-relaxed text-[hsl(28,18%,26%)]">
                  Your enquiry is with the Woman of Taste team in BizBrain. We will reply to{" "}
                  <strong>{form.email}</strong> to set up the meeting.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/journal" className="wot-cta wot-cta-sm wot-cta-ghost">
                    Read the Journal <ArrowRight size={14} />
                  </Link>
                  <Link href="/services" className="wot-cta wot-cta-sm wot-cta-navy">
                    All services <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-light text-[hsl(225,50%,22%)] mb-1">Start here</h2>
                  <p className="font-sans text-xs text-[hsl(28,16%,42%)]">
                    Only your name and email are required. Everything else is optional.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className={labelClass}>Your name *</label>
                    <input
                      id="enquiry-name"
                      className={inputClass}
                      value={form.name}
                      onChange={(e) => setField("name", e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="enquiry-email" className={labelClass}>Email address *</label>
                    <input
                      id="enquiry-email"
                      type="email"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className={labelClass}>Phone number (optional)</label>
                  <input
                    id="enquiry-phone"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    placeholder="For a quicker reply"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-message" className={labelClass}>Anything you want us to know first? (optional)</label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    className={inputClass}
                    value={form.message}
                    onChange={(e) => setField("message", e.target.value)}
                    placeholder="A sentence or two is plenty."
                  />
                </div>

                <details className="group rounded-2xl border border-[hsl(35,15%,84%)] bg-white/70">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                    <span>
                      <span className="block font-serif text-lg text-[hsl(225,50%,22%)]">Optional questionnaire</span>
                      <span className="mt-1 block font-sans text-xs text-[hsl(28,16%,42%)]">
                        Help us prepare. You can leave it closed and still book a meeting.
                      </span>
                    </span>
                    <ChevronDown size={18} className="shrink-0 text-[hsl(38,45%,45%)] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="grid gap-6 border-t border-[hsl(35,15%,84%)] px-5 py-6 sm:grid-cols-2">
                    {activeConfig.questions.map((question) => (
                      <QuestionField
                        key={question.label}
                        question={question}
                        value={form.answers[question.label] ?? ""}
                        onChange={(value) => setAnswer(question.label, value)}
                      />
                    ))}
                  </div>
                </details>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={loading} className="wot-cta wot-cta-gold w-full justify-center disabled:opacity-60">
                  {loading ? "Sending…" : "Request a meeting"} <ArrowRight size={15} />
                </button>
                <p className="text-center font-sans text-xs text-[hsl(28,16%,42%)]">
                  We will only use these details to reply to your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
