import { Hero } from "./components/hero";
import { AureusShowcase } from "./components/AureusShowcase";
import Footer from "./components/Footer";
import PhotographySection from "./components/PhotographySection";

export default function Page() {
  return (
    <main id="content" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Hero />
      <AureusShowcase />
      <PhotographySection />
      <Footer />
    </main>
  );
}

