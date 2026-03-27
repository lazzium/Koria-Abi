"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientOTPScreen() {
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
        
        <h1 className="text-xl font-bold text-gray-900 mb-2">Vérification OTP</h1>
        <p className="text-gray-500 text-sm mb-8">
          Entrez le code à 4 chiffres envoyé au <span className="font-medium text-gray-700">+229 97 45 67 89</span>
        </p>
        
        {/* OTP inputs */}
        <div className="flex justify-center gap-4 mb-8">
          {["3", "8", "7", ""].map((digit, index) => (
            <div
              key={index}
              className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center text-2xl font-bold ${
                digit ? "border-teal-500 bg-teal-50 text-teal-700" : "border-gray-200 bg-gray-50 text-gray-400"
              }`}
            >
              {digit || "_"}
            </div>
          ))}
        </div>
        
        {/* Resend */}
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-2">Vous n'avez pas reçu le code ?</p>
          <button className="text-teal-500 font-medium text-sm">
            Renvoyer dans 00:45
          </button>
        </div>
      </div>
      
      {/* Button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Vérifier
        </Button>
      </div>
    </div>
  )
}
