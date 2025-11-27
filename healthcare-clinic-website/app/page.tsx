"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Treatments } from "@/components/treatments"
import { WhyChooseUs } from "@/components/why-choose-us"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Treatments />
      <WhyChooseUs />
      <CTA />
      <Footer />
    </div>
  )
}
