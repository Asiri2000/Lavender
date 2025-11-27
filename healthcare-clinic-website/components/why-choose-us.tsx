import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

const reasons = [
  {
    title: "Certified Professionals",
    description: "Our doctors and specialists are highly trained and certified in aesthetic medicine.",
  },
  {
    title: "Advanced Technology",
    description: "State-of-the-art laser and aesthetic equipment for optimal results.",
  },
  {
    title: "Personalized Plans",
    description: "Customized treatment plans tailored to your specific skin and hair concerns.",
  },
  {
    title: "Safe & Proven",
    description: "Evidence-based treatments with a strong track record of safety and efficacy.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance-custom">
            Why Choose Lavender?
          </h2>
          <p className="text-lg text-muted-foreground">
            Excellence in aesthetic medicine, combined with genuine care for your wellbeing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, idx) => (
            <Card key={idx} className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
