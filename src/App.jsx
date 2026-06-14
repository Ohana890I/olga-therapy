import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Updates from "./components/Updates";
import Stories from "./components/Stories";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { testFirebase } from "./testFirebase";
function App() {









  return (
    <>
      <Navbar />
      <WhatsAppButton />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="updates">
        <Updates />
      </section>

      <section id="stories">
        <Stories />
      </section>

      <section id="reviews">
        <Testimonials />
      </section>

      <section id="contact">
        <Contact />
        <Footer />
      </section>
    </>
  );
}

export default App;