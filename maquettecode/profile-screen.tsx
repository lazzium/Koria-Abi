"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Camera, ChevronRight, User, Phone, Star, Smartphone } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

const favoriteNetworks = [
  { name: "MTN", number: "+229 97 45 67 89", color: "bg-yellow-400" },
  { name: "Moov", number: "+229 66 12 34 56", color: "bg-blue-500" },
]

export function ClientProfileScreen() {
  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Profil</h1>
      </div>
      
      {/* Profile photo */}
      <div className="bg-white px-6 py-8 flex flex-col items-center border-b border-gray-100">
        <div className="relative mb-4">
          <KoriaLogo size="xl" variant="light" className="w-24 h-24 text-4xl" />
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center border-2 border-white">
            <Camera className="w-4 h-4 text-white" />
          </button>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Amina Koffi</h2>
        <p className="text-gray-500 text-sm">Membre depuis Mars 2024</p>
      </div>
      
      {/* Info */}
      <div className="flex-1 overflow-auto">
        <div className="bg-white mt-3">
          <div className="px-6 py-3">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Informations</p>
          </div>
          
          <button className="w-full flex items-center gap-4 px-6 py-4 border-b border-gray-100">
            <User className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-left">
              <p className="text-xs text-gray-500">Nom complet</p>
              <p className="text-sm font-medium text-gray-900">Amina Koffi</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
          
          <button className="w-full flex items-center gap-4 px-6 py-4">
            <Phone className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-left">
              <p className="text-xs text-gray-500">Téléphone</p>
              <p className="text-sm font-medium text-gray-900">+229 97 45 67 89</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
        </div>
        
        {/* Favorite networks */}
        <div className="bg-white mt-3">
          <div className="px-6 py-3 flex items-center justify-between">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Réseaux favoris</p>
            <button className="text-xs text-teal-500 font-medium">Ajouter</button>
          </div>
          
          {favoriteNetworks.map((network, index) => (
            <div key={index} className="flex items-center gap-4 px-6 py-4 border-b border-gray-100 last:border-0">
              <div className={`w-10 h-10 ${network.color} rounded-lg flex items-center justify-center`}>
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{network.name}</p>
                <p className="text-xs text-gray-500">{network.number}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
      
      {/* Save button */}
      <div className="bg-white p-6 border-t border-gray-100">
        <Button className="w-full h-12 bg-teal-500 hover:bg-teal-600 text-white rounded-xl">
          Enregistrer
        </Button>
      </div>
    </div>
  )
}
