import { CTA } from "@/components/CTA";
import { Dashboard } from "@/components/Dashboard";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Impact } from "@/components/Impact";
import { Navbar } from "@/components/Navbar";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Tech } from "@/components/Tech";
import { Workflow } from "@/components/Workflow";


export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <Problem />

      <Solution />

      <Features />

      <HowItWorks />

      <Workflow />

      <Tech />

      <Dashboard />

      <Impact />

      <CTA />

      <Footer />
    </main>
  );
}
