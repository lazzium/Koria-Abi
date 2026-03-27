"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Star, MapPin, Clock, Check } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

const agents = [
  { name: "Agent Mathieu", distance: "300m", rating: 4.8, fee: 200, time: "5 min", selected: true },
  { name: "Agent Carine", distance: "450m", rating: 4.6, fee: 200, time: "7 min", selected: false },
  { name: "Agent Kofi", distance: "800m", rating: 4.9, fee: 150, time: "12 min", selected: false },
]

export function ClientChooseAgentScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Choisir un agent</h1>
      </div>
      
      {/* Summary */}
      <div className="mx-4 mt-4 p-4 bg-teal-50 rounded-xl border border-teal-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Transfert</span>
          <span className="font-medium text-gray-900">10 000 FCFA</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-gray-600">MTN vers Celtis</span>
          <span className="text-gray-500">+229 66 78 90 12</span>
        </div>
      </div>
      
      {/* Agents list */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-auto">
        <p className="text-sm text-gray-500 mb-2">Agents disponibles ({agents.length})</p>
        
        {agents.map((agent, index) => (
          <div 
            key={index}
            className={`p-4 rounded-xl border-2 transition-all ${
              agent.selected 
                ? "border-teal-500 bg-teal-50" 
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <KoriaLogo size="sm" variant="light" className="w-12 h-12 text-base" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                  {agent.selected && (
                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {agent.distance}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    {agent.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {agent.time}
                  </span>
                </div>
                <div className="mt-2 text-sm">
                  <span className="text-gray-600">Frais: </span>
                  <span className="font-medium text-teal-600">{agent.fee} FCFA</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Button */}
      <div className="p-6 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-600">Total à payer</span>
          <span className="text-xl font-bold text-gray-900">10 200 FCFA</span>
        </div>
        <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-base font-medium">
          Valider cet agent
        </Button>
      </div>
    </div>
  )
}
