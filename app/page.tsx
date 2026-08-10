import Hero from "@/components/sections/Hero";
import Navbar from "@/components/sections/Navbar";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen mt-5">
      <Navbar />
      <main className="pt-25px">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
    
    </div>
  );
}

