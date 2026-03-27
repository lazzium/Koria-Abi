"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronDown } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientPhoneInputScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-6 pt-8">
        <KoriaLogo size="lg" variant="light" className="mb-6" />
        
        <h1 className="text-xl font-bold text-gray-900 mb-2">Numéro de téléphone</h1>
        <p className="text-gray-500 text-sm mb-8">
          Entrez votre numéro de téléphone. Nous vous enverrons un code de vérification par SMS.
        </p>
        
        {/* Phone input */}
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <button className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200">
            <span className="text-lg">🇧🇯</span>
            <span className="text-sm font-medium text-gray-700">+229</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          <input
            type="tel"
            placeholder="XX XX XX XX"
            className="flex-1 bg-transparent text-lg font-medium text-gray-900 placeholder:text-gray-400 outline-none"
            defaultValue="97 45 67 89"
          />
        </div>
      </div>
      
      {/* Button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Envoyer le code
        </Button>
      </div>
    </div>
  )
}
