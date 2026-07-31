import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Integrations } from "@/components/Integrations";
import { Diagnosis } from "@/components/Diagnosis";
import { About } from "@/components/About";
import { Channels } from "@/components/Channels";
import { Services } from "@/components/Services";
import { Consulting } from "@/components/Consulting";
import { Scheduling } from "@/components/Scheduling";
import { MarinCore } from "@/components/MarinCore";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Home = () => (
  <>
    <Navbar />
    <main className="overflow-x-hidden">
      <Hero />
      <Integrations />
      <Diagnosis />
      <Channels />
      <Services />
      <About />
      <Consulting />
      <Scheduling />
      <MarinCore />
      <Faq />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Home;
