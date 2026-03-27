"use client"

import { Button } from "@/components/ui/button"
import { Star, CheckCircle, AlertTriangle } from "lucide-react"

export function ClientFeedbackScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Success header */}
      <div className="bg-teal-500 text-white p-8 pb-16 rounded-b-3xl text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-teal-500" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Mission accomplie !</h1>
        <p className="text-teal-100">Votre transfert a été effectué avec succès</p>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-6 -mt-8">
        {/* Summary card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Montant transféré</span>
            <span className="font-bold text-gray-900">10 000 FCFA</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Frais</span>
            <span className="text-gray-700">200 FCFA</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Bénéficiaire</span>
            <span className="text-gray-700">+229 66 78 90 12</span>
          </div>
        </div>
        
        {/* Rating */}
        <div className="text-center mb-6">
          <p className="text-gray-700 font-medium mb-4">Comment était l'agent Mathieu ?</p>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} className="p-1">
                <Star className={`w-10 h-10 ${
                  star <= 4 
                    ? "text-yellow-400 fill-yellow-400" 
                    : "text-gray-300"
                }`} />
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">4/5 - Très bien</p>
        </div>
        
        {/* Comment */}
        <div className="mb-6">
          <textarea 
            className="w-full h-24 p-4 bg-gray-50 rounded-xl border border-gray-200 text-sm text-gray-700 resize-none outline-none focus:border-teal-500"
            placeholder="Laissez un commentaire (optionnel)..."
            defaultValue="Rapide et efficace !"
          />
        </div>
        
        {/* Report */}
        <button className="w-full flex items-center justify-center gap-2 p-3 text-red-500 text-sm">
          <AlertTriangle className="w-4 h-4" />
          Signaler un problème
        </button>
      </div>
      
      {/* Button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Terminer
        </Button>
      </div>
    </div>
  )
}
