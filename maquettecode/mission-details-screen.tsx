"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronDown, ArrowRight } from "lucide-react"

export function ClientMissionDetailsScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Détails du transfert</h1>
      </div>
      
      {/* Progress */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === 1 ? "bg-teal-500 text-white" : "bg-gray-100 text-gray-400"
              }`}>
                {step}
              </div>
              {step < 4 && <div className={`w-12 h-1 mx-1 ${step < 1 ? "bg-teal-500" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>
      </div>
      
      {/* Form */}
      <div className="flex-1 px-6 space-y-4 overflow-auto">
        {/* From network */}
        <div>
          <label className="text-sm text-gray-500 mb-2 block">Réseau de départ</label>
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-xs font-bold text-black">MTN</span>
              </div>
              <span className="font-medium text-gray-900">MTN Mobile Money</span>
            </div>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        
        {/* Arrow */}
        <div className="flex justify-center">
          <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
            <ArrowRight className="w-5 h-5 text-teal-500 rotate-90" />
          </div>
        </div>
        
        {/* To network */}
        <div>
          <label className="text-sm text-gray-500 mb-2 block">Réseau d'arrivée</label>
          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-xs font-bold text-white">CEL</span>
              </div>
              <span className="font-medium text-gray-900">Celtis Cash</span>
            </div>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        
        {/* Amount */}
        <div>
          <label className="text-sm text-gray-500 mb-2 block">Montant à transférer</label>
          <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
            <input 
              type="text" 
              placeholder="0" 
              defaultValue="10 000"
              className="flex-1 bg-transparent text-xl font-bold text-gray-900 outline-none"
            />
            <span className="text-gray-500 font-medium">FCFA</span>
          </div>
        </div>
        
        {/* Recipient */}
        <div>
          <label className="text-sm text-gray-500 mb-2 block">Numéro du bénéficiaire</label>
          <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-gray-500 mr-2">+229</span>
            <input 
              type="tel" 
              placeholder="XX XX XX XX" 
              defaultValue="66 78 90 12"
              className="flex-1 bg-transparent text-lg font-medium text-gray-900 outline-none"
            />
          </div>
        </div>
      </div>
      
      {/* Button */}
      <div className="p-6">
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Continuer
        </Button>
      </div>
    </div>
  )
}
