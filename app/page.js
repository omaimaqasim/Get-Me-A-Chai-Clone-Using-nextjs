import Image from "next/image";
import Hero from "@/components/Hero";
import Features from "@/components/feature-section/Features";
export default function Home() {
  return (
    <div>
      <Hero />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
      <Features />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
    </div>
  );
}
