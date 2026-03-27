"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Gift, Copy, Share2, Users, CheckCircle } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

const invitedFriends = [
  { name: "Koffi Jean", status: "joined", bonus: "500 F" },
  { name: "Marie Ago", status: "pending", bonus: "-" },
]

export function ClientReferralScreen() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Parrainage</h1>
      </div>
      
      {/* Hero */}
      <div className="bg-gradient-to-br from-teal-500 to-teal-600 mx-4 mt-4 p-6 rounded-2xl text-white text-center">
        <KoriaLogo size="lg" variant="white" className="mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Invitez vos amis</h2>
        <p className="text-teal-100 text-sm mb-4">
          Gagnez une mission sans frais pour chaque ami qui rejoint Koria !
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-2xl font-bold">2</p>
            <p className="text-xs text-teal-100">Amis invités</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-2xl font-bold">500 F</p>
            <p className="text-xs text-teal-100">Bonus gagnés</p>
          </div>
        </div>
      </div>
      
      {/* Referral code */}
      <div className="px-4 py-6">
        <p className="text-sm text-gray-500 mb-2 text-center">Votre code de parrainage</p>
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <span className="flex-1 text-center text-xl font-bold text-gray-900 tracking-widest">KORIA-AMI24</span>
          <button className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
            <Copy className="w-5 h-5 text-teal-600" />
          </button>
        </div>
        
        <Button className="w-full h-12 bg-green-500 hover:bg-green-600 text-white rounded-xl mt-4 flex items-center justify-center gap-2">
          <Share2 className="w-5 h-5" />
          Partager sur WhatsApp
        </Button>
      </div>
      
      {/* Invited friends */}
      <div className="flex-1 px-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Amis invités
          </p>
        </div>
        
        <div className="space-y-2">
          {invitedFriends.map((friend, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <KoriaLogo size="sm" variant="light" className="w-10 h-10 text-sm" />
              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm">{friend.name}</p>
                <p className={`text-xs ${friend.status === "joined" ? "text-teal-500" : "text-amber-500"}`}>
                  {friend.status === "joined" ? "Inscrit" : "En attente"}
                </p>
              </div>
              {friend.status === "joined" && (
                <span className="text-sm font-medium text-teal-600 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  {friend.bonus}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
