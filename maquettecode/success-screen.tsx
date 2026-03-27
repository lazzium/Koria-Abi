"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, ThumbsUp } from "lucide-react"

export function ClientSuccessScreen() {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-6">
      {/* Success icon */}
      <div className="w-28 h-28 bg-teal-100 rounded-full flex items-center justify-center mb-6">
        <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center">
          <ThumbsUp className="w-10 h-10 text-white" />
        </div>
      </div>
      
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Compte créé !</h1>
      <p className="text-gray-500 text-center text-sm mb-8 max-w-xs">
        Votre compte a été créé avec succès. Vous pouvez maintenant utiliser KORIA pour vos transferts.
      </p>
      
      {/* Features */}
      <div className="w-full space-y-3 mb-8">
        {[
          "Transferts inter-réseaux rapides",
          "Agents vérifiés près de vous",
          "Historique de vos transactions"
        ].map((feature, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl">
            <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
            <span className="text-sm text-gray-700">{feature}</span>
          </div>
        ))}
      </div>
      
      <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
        Commencer
      </Button>
    </div>
  )
}
