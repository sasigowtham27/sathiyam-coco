import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Products from "./components/Products.jsx";
import { About, Process, Quality, Specifications, Uses, Blog, Faq } from "./components/Sections.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppWidget from "./components/WhatsAppWidget.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#products">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Products />
        <About />
        <Process />
        <Quality />
        <Specifications />
        <Uses />
        <Blog />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
