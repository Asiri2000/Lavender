import { Heart, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-foreground text-primary-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-foreground font-bold">
                L
              </div>
              <div>
                <h3 className="font-bold text-lg">Lavender</h3>
                <p className="text-sm opacity-75">Aesthetic Medical Clinic</p>
              </div>
            </div>
            <p className="text-sm opacity-75 leading-relaxed">
              Where beauty and professionalism align. Expert treatments you can trust.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#treatments" className="hover:opacity-100 transition">
                  Treatments
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:opacity-100 transition">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm opacity-75">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+1234567890" className="hover:opacity-100 transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@lavender.com" className="hover:opacity-100 transition">
                  info@lavender.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Beauty Lane, Medical City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm opacity-75">
          <p>© 2025 Lavender Aesthetic Medical Clinic. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart size={16} className="text-primary" /> for beauty & wellness
          </div>
        </div>
      </div>
    </footer>
  )
}
