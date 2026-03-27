"use client"

import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientWaitingAgentScreen() {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-6">
      {/* Loading animation */}
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
        <div className="absolute inset-0 rounded-full border-4 border-teal-500 border-t-transparent animate-spin" />
        <div className="absolute inset-4 bg-teal-50 rounded-full flex items-center justify-center">
          <KoriaLogo size="md" variant="light" />
        </div>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 mb-2">En attente de l'agent</h1>
      <p className="text-gray-500 text-center text-sm mb-2">
        En attente de la confirmation de liquidité de l'agent...
      </p>
      <p className="text-teal-500 font-medium text-sm mb-8">Agent Mathieu</p>
      
      {/* Info card */}
      <div className="w-full p-4 bg-gray-50 rounded-xl mb-8">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-500">Montant</span>
          <span className="font-medium text-gray-900">10 000 FCFA</span>
        </div>
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-500">Frais</span>
          <span className="font-medium text-gray-900">200 FCFA</span>
        </div>
        <div className="h-px bg-gray-200 my-2" />
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Total</span>
          <span className="font-bold text-teal-600">10 200 FCFA</span>
        </div>
      </div>
      
      <Button variant="outline" className="w-full h-12 border-red-200 text-red-500 hover:bg-red-50 rounded-xl">
        Annuler la demande
      </Button>
    </div>
  )
}
