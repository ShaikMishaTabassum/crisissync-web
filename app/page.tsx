import { CTA } from "@/src/components/CTA";
import { Dashboard } from "@/src/components/Dashboard";
import { Features } from "@/src/components/Features";
import { Footer } from "@/src/components/Footer";
import { Hero } from "@/src/components/hero";
import { HowItWorks } from "@/src/components/HowItWorks";
import { Impact } from "@/src/components/Impact";
import { Navbar } from "@/src/components/Navbar";
import { Problem } from "@/src/components/Problem";
import { Solution } from "@/src/components/Solution";
import { Tech } from "@/src/components/Tech";
import { Workflow } from "@/src/components/Workflow";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Workflow />
        <Dashboard />
        <Tech />
        <HowItWorks />
        <Impact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
