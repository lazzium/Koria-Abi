"use client"

import { Button } from "@/components/ui/button"
import { Menu, Bell, MapPin, ArrowRightLeft, Phone, ChevronUp } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientHomeMapScreen() {
  return (
    <div className="h-full bg-gray-100 flex flex-col relative">
      {/* Map background */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50 to-gray-100">
        {/* Fake map grid */}
        <svg className="w-full h-full opacity-20" viewBox="0 0 100 100">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#0d9488" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
        
        {/* Agent markers */}
        <div className="absolute top-24 left-16 w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white">
          <span className="text-white text-xs font-bold">K</span>
        </div>
        <div className="absolute top-40 right-12 w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white">
          <span className="text-white text-xs font-bold">K</span>
        </div>
        <div className="absolute top-56 left-24 w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white">
          <span className="text-white text-xs font-bold">K</span>
        </div>
        
        {/* User marker */}
        <div className="absolute top-44 left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg border-3 border-white">
          <div className="w-4 h-4 bg-white rounded-full" />
        </div>
      </div>
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
          <Menu className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex items-center gap-3">
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md relative">
            <Bell className="w-5 h-5 text-gray-700" />
            <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>
      </div>
      
      {/* Location bar */}
      <div className="relative z-10 mx-4 bg-white rounded-xl shadow-md p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
          <MapPin className="w-5 h-5 text-teal-500" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-500">Votre position</p>
          <p className="text-sm font-medium text-gray-900">Cotonou, Quartier Akpakpa</p>
        </div>
      </div>
      
      {/* Bottom sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-20">
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        </div>
        
        <div className="px-6 pb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Quelle opération aujourd'hui ?</h2>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            <button className="flex flex-col items-center p-4 bg-teal-50 rounded-xl border-2 border-teal-500">
              <ArrowRightLeft className="w-6 h-6 text-teal-500 mb-2" />
              <span className="text-xs font-medium text-teal-700">Transfert</span>
            </button>
            <button className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
              <KoriaLogo size="sm" variant="light" className="w-6 h-6 text-xs mb-2" />
              <span className="text-xs font-medium text-gray-600">Depot</span>
            </button>
            <button className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
              <Phone className="w-6 h-6 text-gray-500 mb-2" />
              <span className="text-xs font-medium text-gray-600">Forfait</span>
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-teal-500 rounded-full" />
            <span>3 agents disponibles autour de vous</span>
          </div>
        </div>
      </div>
    </div>
  )
}
