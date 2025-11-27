"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
              L
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">Lavender</h1>
              <p className="text-xs text-muted-foreground">Aesthetic Medical Clinic</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#treatments" className="text-sm font-medium hover:text-primary transition">
              Treatments
            </a>
            <a href="#why-us" className="text-sm font-medium hover:text-primary transition">
              Why Us
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Book Appointment</Button>
          </nav>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <a href="#treatments" className="text-sm font-medium hover:text-primary transition">
              Treatments
            </a>
            <a href="#why-us" className="text-sm font-medium hover:text-primary transition">
              Why Us
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Book Appointment</Button>
          </nav>
        )}
      </div>
    </header>
  )
}
