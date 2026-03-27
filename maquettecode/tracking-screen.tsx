"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, Circle, Loader2, Phone, MessageCircle } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

const steps = [
  { label: "Paiement envoyé", status: "done", time: "14:32" },
  { label: "Paiement reçu par l'agent", status: "done", time: "14:33" },
  { label: "Dépôt Celtis en cours", status: "current", time: "" },
  { label: "Transaction terminée", status: "pending", time: "" },
]

export function ClientTrackingScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header with agent */}
      <div className="bg-teal-500 text-white p-6 rounded-b-3xl">
        <h1 className="text-lg font-semibold mb-4">Suivi de l'opération</h1>
        
        <div className="flex items-center gap-4">
          <KoriaLogo size="md" variant="white" className="w-14 h-14 text-xl" />
          <div className="flex-1">
            <h2 className="font-bold">Agent Mathieu</h2>
            <p className="text-teal-100 text-sm">Effectue votre transfert...</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-6 py-6">
        {/* Summary */}
        <div className="p-4 bg-gray-50 rounded-xl mb-6">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-gray-500">MTN vers Celtis</span>
            <span className="font-bold text-gray-900">10 000 FCFA</span>
          </div>
          <div className="text-xs text-gray-400">Vers +229 66 78 90 12</div>
        </div>
        
        {/* Progress steps */}
        <div className="space-y-0">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                {step.status === "done" ? (
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                ) : step.status === "current" ? (
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                    <Loader2 className="w-5 h-5 text-teal-500 animate-spin" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Circle className="w-5 h-5 text-gray-300" />
                  </div>
                )}
                {index < steps.length - 1 && (
                  <div className={`w-0.5 h-12 ${
                    step.status === "done" ? "bg-teal-500" : "bg-gray-200"
                  }`} />
                )}
              </div>
              <div className="pt-1 pb-8">
                <p className={`font-medium ${
                  step.status === "pending" ? "text-gray-400" : "text-gray-900"
                }`}>
                  {step.label}
                </p>
                {step.time && (
                  <p className="text-xs text-gray-400 mt-1">{step.time}</p>
                )}
                {step.status === "current" && (
                  <p className="text-xs text-teal-500 mt-1">En cours...</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <div className="p-6 border-t border-gray-100">
        <Button variant="outline" className="w-full h-12 border-red-200 text-red-500 hover:bg-red-50 rounded-xl">
          Signaler un problème
        </Button>
      </div>
    </div>
  )
}
