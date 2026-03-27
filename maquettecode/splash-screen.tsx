"use client"

import { KoriaLogo } from "@/components/koria/koria-logo"

export function ClientSplashScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-teal-400 to-teal-500 flex flex-col items-center justify-center">
      <KoriaLogo size="xl" variant="white" className="mb-4" />
      <h1 className="text-2xl font-bold text-white mb-2">KORIA</h1>
      <p className="text-teal-100 text-sm">Transfert facile, partout</p>
      
      <div className="absolute bottom-16 flex items-center gap-2">
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  )
}
