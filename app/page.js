import Image from "next/image";
import Hero from "@/components/Hero";
import Features from "@/components/feature-section/Features";
import About from "@/components/About";
export default function Home() {
  return (
    <div>
      <Hero />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
      <Features />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
      <About/>
    </div>
  );
}
