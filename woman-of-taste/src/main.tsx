import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

// The prerendered crawler shell is hidden by CSS until React commits. Removing
// the flag here makes the real app visible in the same frame, so users never
// see the temporary text-only version first.
flushSync(() => {
  root.render(
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
});
rootElement.removeAttribute("data-prerender");
