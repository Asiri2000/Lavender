import type { LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

interface TreatmentCardProps {
  name: string
  icon: LucideIcon
  bgGradient: string
}

export function TreatmentCard({ name, icon: Icon, bgGradient }: TreatmentCardProps) {
  return (
    <Card
      className={`p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 bg-gradient-to-br ${bgGradient} border-0`}
    >
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div className="p-3 rounded-full bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h4 className="font-semibold text-foreground text-sm sm:text-base">{name}</h4>
      </div>
    </Card>
  )
}
