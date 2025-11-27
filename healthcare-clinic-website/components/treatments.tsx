import { TreatmentCard } from "@/components/treatment-card"
import { Sparkles, Zap, Droplet, Wind, Leaf, Heart, Scissors, Lightbulb, Shield, Sun, Waves } from "lucide-react"

const treatmentCategories = [
  {
    category: "Skin Care",
    color: "from-pink-100 to-rose-100",
    treatments: [
      { name: "HydraFacial", icon: Droplet },
      { name: "Chemical Peels", icon: Sparkles },
      { name: "Acne & Scar Treatments", icon: Heart },
      { name: "Pigmentation", icon: Sun },
      { name: "Anti-Aging", icon: Leaf },
      { name: "PRP Facial", icon: Wind },
    ],
  },
  {
    category: "Wrinkle & Lifting",
    color: "from-purple-100 to-pink-100",
    treatments: [
      { name: "Wrinkle Reduction", icon: Zap },
      { name: "Skin Tightening", icon: Shield },
      { name: "Botox & Fillers", icon: Lightbulb },
      { name: "Thread Lift", icon: Waves },
    ],
  },
  {
    category: "Laser Treatments",
    color: "from-blue-100 to-purple-100",
    treatments: [
      { name: "CO₂ Laser", icon: Zap },
      { name: "Pigmentation Laser", icon: Sun },
      { name: "Scar Laser", icon: Sparkles },
      { name: "Hair Removal Laser", icon: Scissors },
    ],
  },
  {
    category: "Hair & Scalp",
    color: "from-amber-100 to-orange-100",
    treatments: [
      { name: "Hair Transplant (FUE)", icon: Leaf },
      { name: "PRP for Hair", icon: Droplet },
      { name: "Hair Regrowth", icon: Wind },
      { name: "Dandruff Care", icon: Shield },
    ],
  },
  {
    category: "Removals",
    color: "from-green-100 to-emerald-100",
    treatments: [
      { name: "Moles", icon: Heart },
      { name: "Skin Tags", icon: Scissors },
      { name: "Warts", icon: Sparkles },
      { name: "Milia", icon: Droplet },
    ],
  },
  {
    category: "Body Treatments",
    color: "from-indigo-100 to-blue-100",
    treatments: [
      { name: "Stretch Marks", icon: Waves },
      { name: "Underarm Lightening", icon: Sun },
      { name: "Scar Reduction", icon: Shield },
      { name: "Body Contouring", icon: Zap },
    ],
  },
]

export function Treatments() {
  return (
    <section id="treatments" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance-custom">Our Treatments</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive aesthetic and medical treatments tailored to your unique needs.
          </p>
        </div>

        <div className="space-y-12">
          {treatmentCategories.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-primary flex items-center gap-2">{cat.category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.treatments.map((treatment, tidx) => (
                  <TreatmentCard key={tidx} name={treatment.name} icon={treatment.icon} bgGradient={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
