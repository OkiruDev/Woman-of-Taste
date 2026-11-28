import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Compass, CalendarDays, Sparkles, Briefcase, BookOpen, Info, Mail, type LucideIcon } from "lucide-react";
import { useMobileMenu } from "@/lib/menuStore";
import { FaTiktok, FaInstagram, FaPinterest } from "react-icons/fa";
import { socialLinks } from "@/data/social";
import SiteSearch from "@/components/SiteSearch";

const navItems: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "Explore", href: "/explore", Icon: Compass },
  { label: "What's On", href: "/whats-on", Icon: CalendarDays },
  { label: "Experiences", href: "/experiences", Icon: Sparkles },
  { label: "Services", href: "/services", Icon: Briefcase },
  { label: "Journal", href: "/journal", Icon: BookOpen },
  { label: "About", href: "/about", Icon: Info },
];
// Only in the mobile menu: the desktop bar has no Contact link
const mobileExtra: { label: string; href: string; Icon: LucideIcon }[] = [{ label: "Contact", href: "/contact", Icon: Mail }];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useMobileMenu();
  const [searchOpen, setSearchOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md ${
          scrolled
            ? "bg-[hsl(40,25%,96%)]/98 shadow-md border-b border-[hsl(35,15%,84%)]"
            : "bg-[hsl(40,25%,96%)]/85 border-b border-[hsl(35,15%,88%)]"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <div className="flex items-center gap-3 cursor-pointer">
                <motion.img
                  src="/wot-logo.png"
                  alt="Woman of Taste emblem"
                  className="h-12 w-12 lg:h-14 lg:w-14 object-contain"
                  initial={{ opacity: 0, scale: 0.78, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.9, ease: [0.34, 1.26, 0.64, 1] }}
                  whileHover={{ scale: 1.08, rotate: 6 }}
                  style={{ transformOrigin: "center", mixBlendMode: "multiply" }}
                />
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                >
                  <p
                    className="font-serif text-base sm:text-lg font-semibold leading-none tracking-wide"
                    style={{
                      background: "linear-gradient(90deg, hsl(225,50%,22%) 0%, hsl(38,45%,50%) 40%, hsl(225,50%,22%) 80%, hsl(38,45%,55%) 100%)",
                      backgroundSize: "250% auto",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      animation: "logo-shimmer 5s linear infinite",
                    }}
                  >
                    Woman of Taste
                  </p>
                  <p className="font-sans text-[9px] sm:text-[10px] font-light tracking-[0.2em] text-[hsl(38,45%,50%)] uppercase">
                    Savory & Soulful
                  </p>
                </motion.div>
              </div>
            </Link>
            <style>{`
              @keyframes logo-shimmer {
                0%   { background-position: 200% center; }
                100% { background-position: -50% center; }
              }
            `}</style>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => {
                const active = location === item.href || (item.href !== "/" && location.startsWith(item.href));
                return (
                  <Link key={item.href} href={item.href}>
                    <span
                      className={`relative font-sans text-[11px] font-semibold tracking-widest uppercase cursor-pointer transition-all duration-200 inline-flex items-center py-1 ${
                        active
                          ? "text-[hsl(38,45%,45%)]"
                          : "text-[hsl(28,18%,14%)] hover:text-[hsl(38,45%,45%)]"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-0 -bottom-1 h-[2px] rounded-full bg-[hsl(38,45%,50%)] transition-all duration-200 ${
                          active ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Social + Login + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-3">
                {[
                  { href: socialLinks.tiktok, label: "TikTok", Icon: FaTiktok },
                  { href: socialLinks.instagram, label: "Instagram", Icon: FaInstagram },
                  { href: socialLinks.pinterest, label: "Pinterest", Icon: FaPinterest },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-[hsl(28,18%,18%)] hover:text-[hsl(38,45%,45%)] transition-all duration-200 hover:scale-125 hover:-translate-y-0.5 inline-flex"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
              {/* Search button  -  desktop */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden lg:flex items-center gap-2 font-sans text-[10px] font-semibold tracking-widest uppercase text-[hsl(28,18%,35%)] hover:text-[hsl(38,45%,45%)] transition-all duration-200 border border-[hsl(35,15%,80%)] hover:border-[hsl(38,45%,50%)] hover:bg-[hsl(38,45%,50%,0.06)] rounded-full px-3 py-1.5"
                aria-label="Search"
              >
                <Search size={11} className="transition-transform duration-200 group-hover:scale-110" />
                <span>Search</span>
                <kbd className="font-sans text-[8px] bg-[hsl(40,20%,90%)] border border-[hsl(35,15%,80%)] rounded px-1 py-0.5 leading-none">⌘K</kbd>
              </button>
              {/* Search icon  -  mobile */}
              <button
                className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full text-[hsl(28,18%,22%)] hover:text-[hsl(38,45%,45%)] active:bg-[hsl(40,20%,90%)] transition-colors duration-200"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button
                className="hidden lg:hidden text-[hsl(28,18%,22%)] hover:text-[hsl(38,45%,45%)] transition-all duration-200 hover:scale-110 p-1"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[hsl(40,25%,96%)]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-2 pt-16" style={{ paddingBottom: "var(--wot-nav-h)" }}>
              <Link href="/" onClick={() => setMobileOpen(false)} aria-label="Woman of Taste home" className="mb-3 block">
                <img
                  src="/wot-logo.png"
                  alt="Woman of Taste"
                  className="h-20 w-20 object-contain"
                  style={{ mixBlendMode: "multiply" }}
                />
              </Link>
              {[...navItems, ...mobileExtra].map((item, i) => {
                const active = location === item.href || (item.href !== "/" && location.startsWith(item.href));
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link href={item.href}>
                      <span className={`flex items-center justify-center gap-3 min-h-[52px] w-[260px] rounded-2xl font-serif text-2xl font-light tracking-wide cursor-pointer transition-colors duration-200 active:bg-[hsl(40,20%,92%)] ${active ? "text-[hsl(38,45%,45%)]" : "text-[hsl(225,50%,22%)] hover:text-[hsl(38,45%,45%)]"}`}>
                        <item.Icon size={20} strokeWidth={1.6} className="shrink-0 opacity-80" />
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
              <div className="flex items-center gap-6 mt-2">
                {[
                  { href: socialLinks.tiktok, label: "TikTok", Icon: FaTiktok },
                  { href: socialLinks.instagram, label: "Instagram", Icon: FaInstagram },
                  { href: socialLinks.pinterest, label: "Pinterest", Icon: FaPinterest },
                ].map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-[hsl(28,18%,35%)] hover:text-[hsl(38,45%,45%)] transition-all duration-200 hover:scale-125 inline-flex">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Site Search modal */}
      <AnimatePresence>
        {searchOpen && <SiteSearch onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
