import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/90 to-primary/70">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6 text-balance-custom">
          Ready to Transform Your Look?
        </h2>
        <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
          Schedule your consultation with our experts today and discover the difference professional aesthetic care can
          make.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary text-base h-12 px-8 font-semibold"
          >
            Book Consultation
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-base h-12 px-8 font-semibold bg-transparent"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}
