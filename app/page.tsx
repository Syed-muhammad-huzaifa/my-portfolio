import Intro     from "@/components/Intro";
import Hero      from "@/components/Hero";
import About     from "@/components/About";
import Education from "@/components/Education";
import Skills    from "@/components/Skills";
import Projects  from "@/components/Projects";
import Services  from "@/components/Services";
import Contact   from "@/components/Contact";
import Footer    from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A]">
      <Intro />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
