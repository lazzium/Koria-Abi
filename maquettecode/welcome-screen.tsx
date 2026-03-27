"use client"

import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientWelcomeScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header illustration */}
      <div className="flex-1 bg-gradient-to-b from-teal-50 to-white flex flex-col items-center justify-center px-6">
        <div className="w-48 h-48 relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-teal-100 rounded-full flex items-center justify-center">
              <KoriaLogo size="lg" variant="light" className="w-20 h-20 text-3xl" />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-8 h-8 bg-teal-200 rounded-full opacity-60" />
          <div className="absolute bottom-8 left-2 w-6 h-6 bg-teal-300 rounded-full opacity-40" />
          <div className="absolute top-12 left-8 w-4 h-4 bg-teal-400 rounded-full opacity-50" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Bienvenue sur KORIA</h1>
        <p className="text-gray-500 text-center text-sm leading-relaxed">
          Transférez de l'argent facilement entre tous les réseaux mobiles avec l'aide d'agents près de chez vous.
        </p>
      </div>
      
      {/* Actions */}
      <div className="p-6 space-y-3">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          <Phone className="w-5 h-5 mr-2" />
          Continuer avec mon numéro
        </Button>
        
        <p className="text-center text-xs text-gray-400 px-4">
          En continuant, vous acceptez nos{" "}
          <span className="text-teal-500">Conditions d'utilisation</span> et notre{" "}
          <span className="text-teal-500">Politique de confidentialité</span>
        </p>
      </div>
    </div>
  )
}
