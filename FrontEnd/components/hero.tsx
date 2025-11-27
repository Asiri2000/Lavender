import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      className="w-full py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 relative min-h-screen flex items-center"
      style={{
        backgroundImage: "url(/hero-clinical.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/40"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
        <div className="inline-block mb-4 px-4 py-1 rounded-full bg-secondary/80 text-secondary-foreground text-sm font-medium backdrop-blur-sm">
          ✨ Where Beauty & Professionalism Align
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight text-balance-custom">
          Expert Skin, Hair & Laser Treatments You Can Trust
        </h1>

        <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience premium aesthetic treatments with certified professionals using advanced laser technology for safe,
          effective, and proven results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8">
            Book Appointment
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 text-base h-12 px-8 bg-transparent"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
