"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, MessageSquare, Smartphone, CheckCircle } from "lucide-react"

export function ClientProofScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Validation du paiement</h1>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-6 py-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-teal-500" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Confirmez votre dépôt</h2>
          <p className="text-sm text-gray-500">
            Collez le SMS de confirmation MTN que vous avez reçu après le transfert
          </p>
        </div>
        
        {/* SMS input */}
        <div className="mb-6">
          <label className="text-sm text-gray-500 mb-2 block">Message SMS</label>
          <textarea 
            className="w-full h-32 p-4 bg-gray-50 rounded-xl border border-gray-200 text-sm text-gray-700 resize-none outline-none focus:border-teal-500"
            placeholder="Collez le contenu du SMS ici..."
            defaultValue="Vous avez envoyé 10200 FCFA au 97123456. Votre nouveau solde est de 45000 FCFA. ID: TXN789456123"
          />
        </div>
        
        {/* Or divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-sm text-gray-400">ou</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        
        {/* Auto detect */}
        <button className="w-full p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex items-center justify-center gap-3">
          <Smartphone className="w-5 h-5 text-gray-500" />
          <span className="text-sm text-gray-600">Détection automatique du SMS</span>
        </button>
        
        {/* Info */}
        <div className="mt-6 p-4 bg-amber-50 rounded-xl flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">
            Nous analysons le SMS pour vérifier que le paiement a bien été effectué au bon numéro et avec le bon montant.
          </p>
        </div>
      </div>
      
      {/* Button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Valider le paiement
        </Button>
      </div>
    </div>
  )
}
