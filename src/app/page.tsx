"use client";

import StarField from "@/components/StarField";
import Navbar from "@/components/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Preview from "@/components/landing/Preview";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-midnight">
      <StarField />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="cosmic-divider max-w-4xl mx-auto" />
        <Features />
        <div className="cosmic-divider max-w-4xl mx-auto" />
        <Preview />
        <div className="cosmic-divider max-w-4xl mx-auto" />
        <Testimonials />
        <div className="cosmic-divider max-w-4xl mx-auto" />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
}
