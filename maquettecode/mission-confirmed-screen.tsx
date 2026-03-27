"use client"

import { Button } from "@/components/ui/button"
import { Phone, X, Copy, CheckCircle, AlertCircle } from "lucide-react"

export function ClientMissionConfirmedScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-teal-500 text-white p-6 pb-12 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-semibold">Mission Confirmée</h1>
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
        
        {/* Agent info */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-teal-500">M</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Agent Mathieu</h2>
            <p className="text-teal-100 text-sm">A accepté votre mission</p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-6 -mt-6">
        {/* Instructions card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-4">
          <div className="flex items-start gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Veuillez transférer le montant total au numéro MTN de l'agent ci-dessous :
            </p>
          </div>
          
          {/* Amount */}
          <div className="bg-teal-50 rounded-xl p-4 mb-4">
            <p className="text-sm text-gray-500 mb-1">Montant à envoyer</p>
            <p className="text-2xl font-bold text-teal-700">10 200 FCFA</p>
            <p className="text-xs text-gray-500 mt-1">(10 000 FCFA + 200 FCFA frais)</p>
          </div>
          
          {/* Phone number */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-xs text-gray-500">Numéro MTN de l'agent</p>
              <p className="text-lg font-bold text-gray-900">+229 97 12 34 56</p>
            </div>
            <button className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
              <Copy className="w-5 h-5 text-teal-600" />
            </button>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 h-12 border-gray-200 rounded-xl">
            <X className="w-4 h-4 mr-2" />
            Annuler
          </Button>
          <Button className="flex-1 h-12 bg-teal-500 hover:bg-teal-600 rounded-xl">
            <Phone className="w-4 h-4 mr-2" />
            Appeler
          </Button>
        </div>
      </div>
      
      {/* Bottom button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-base font-medium">
          J'ai effectué le dépôt
        </Button>
      </div>
    </div>
  )
}
