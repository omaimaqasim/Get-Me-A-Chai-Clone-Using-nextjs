import Image from "next/image";
import Hero from "@/components/Hero";
import Features from "@/components/feature-section/Features";
import About from "@/components/About";
export default function Home() {
  return (
    <div>
        {/* Background */}
        <div className="fixed inset-0 -z-10 bg-black">

          {/* Grid */}
          <div
            className="
              absolute inset-0
              bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)]
              bg-[size:14px_24px]
            "
          />

      

        </div>
      <Hero />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
      <Features />
      <div className="sec-breakline w-full h-1 opacity-10 bg-white"></div>
      <About/>
    </div>
  );
}
