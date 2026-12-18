import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-obsidian">Skip to content</a>
      <Navbar />
      <main id="main" className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}
