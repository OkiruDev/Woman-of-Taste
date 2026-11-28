import { ReactNode, useEffect, Suspense, lazy } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import NewsletterSignup from "./NewsletterSignup";
import Breadcrumb from "./Breadcrumb";
import BackToTop from "./BackToTop";
import BottomNav from "./BottomNav";
import { motion } from "framer-motion";

const ChatBot = lazy(() => import("./ChatBot"));

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title }: LayoutProps) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Woman of Taste`;
    } else {
      document.title = "Woman of Taste | Savory & Soulful";
    }
  }, [title]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Breadcrumb currentLabel={title} />
      <motion.main
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>
      <NewsletterSignup />
      <Footer />
      <BackToTop />
      <BottomNav />
      <Suspense fallback={null}>
        <ChatBot />
      </Suspense>
    </div>
  );
}
