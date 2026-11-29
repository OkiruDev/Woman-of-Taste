import { useState } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaLink,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

interface BlogShareProps {
  slug: string;
  title: string;
  excerpt?: string;
  variant?: "light" | "dark";
}

const ARTICLE_ORIGIN = "https://www.womanoftaste.co.za";

/** Always share the clean canonical article URL, never the current browser URL. */
export function canonicalArticleUrl(slug: string): string {
  return `${ARTICLE_ORIGIN}/journal/${slug}`;
}

function taggedUrl(
  canonical: string,
  source: string,
  medium: "social" | "email" | "referral",
): string {
  const url = new URL(canonical);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", "journal_share");
  url.searchParams.set("utm_content", url.pathname.split("/").filter(Boolean).pop() ?? "article");
  return url.toString();
}

export default function BlogShare({ slug, title, excerpt = "", variant = "dark" }: BlogShareProps) {
  const [copied, setCopied] = useState(false);
  const canonical = canonicalArticleUrl(slug);

  const channels = [
    {
      label: "WhatsApp",
      source: "whatsapp",
      medium: "social" as const,
      Icon: FaWhatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(`${title}\n\n${taggedUrl(canonical, "whatsapp", "social")}`)}`,
    },
    {
      label: "Facebook",
      source: "facebook",
      medium: "social" as const,
      Icon: FaFacebookF,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(taggedUrl(canonical, "facebook", "social"))}`,
    },
    {
      label: "X",
      source: "x",
      medium: "social" as const,
      Icon: FaXTwitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(taggedUrl(canonical, "x", "social"))}`,
    },
    {
      label: "LinkedIn",
      source: "linkedin",
      medium: "social" as const,
      Icon: FaLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(taggedUrl(canonical, "linkedin", "social"))}`,
    },
    {
      label: "Email",
      source: "email",
      medium: "email" as const,
      Icon: FaEnvelope,
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${excerpt ? `${excerpt}\n\n` : ""}${taggedUrl(canonical, "email", "email")}`)}`,
    },
  ];

  const copyLink = taggedUrl(canonical, "copy_link", "referral");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyLink);
    } catch {
      const input = document.createElement("textarea");
      input.value = copyLink;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  const light = variant === "light";
  const labelClass = light
    ? "font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(40,25%,72%)]"
    : "font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(28,18%,45%)]";
  const buttonClass = light
    ? "flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-3 py-2 font-sans text-xs font-medium text-[hsl(40,25%,92%)] transition-colors hover:border-[hsl(38,45%,65%)] hover:bg-white/10"
    : "flex items-center gap-2 rounded-full border border-[hsl(35,15%,84%)] bg-[hsl(40,30%,98%)] px-3 py-2 font-sans text-xs font-medium text-[hsl(225,50%,24%)] transition-colors hover:border-[hsl(38,45%,55%)] hover:bg-[hsl(38,45%,94%)]";

  return (
    <div className="mt-8 flex flex-wrap items-center gap-2">
      <span className={`${labelClass} mr-1`}>Share this article</span>
      {channels.map(({ label, Icon, href }) => (
        <a
          key={label}
          href={href}
          target={label === "Email" ? undefined : "_blank"}
          rel={label === "Email" ? undefined : "noopener noreferrer"}
          aria-label={`Share on ${label}`}
          className={buttonClass}
        >
          <Icon size={13} aria-hidden="true" />
          {label}
        </a>
      ))}
      <button type="button" onClick={handleCopy} aria-label="Copy article link" className={buttonClass}>
        <FaLink size={13} aria-hidden="true" />
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
