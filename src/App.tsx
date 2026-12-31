import { Header } from "./components/Header";
import { ContactSection, FloatingWhatsApp, Footer } from "./components/ContactAndFooter";
import { BackToTop } from "./components/BackToTop";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Gallery } from "./sections/Gallery";
import { Location } from "./sections/Location";
import { useReveal } from "./hooks/useReveal";

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Gallery />
        <Location />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}

export default App;
