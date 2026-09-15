import Hero from "@/components/sections/Hero";
import Navbar from "@/components/sections/Navbar";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen">
        <Navbar />
        <main className="relative">
          <Hero />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
