"use client"

import { Home, Clock, User, Bell, Gift, Settings, LogOut, X, ChevronRight } from "lucide-react"
import { KoriaLogo } from "@/components/koria/koria-logo"

const menuItems = [
  { icon: Home, label: "Accueil", active: true },
  { icon: Clock, label: "Historique", active: false },
  { icon: User, label: "Profil", active: false },
  { icon: Bell, label: "Notifications", badge: 3, active: false },
  { icon: Gift, label: "Parrainage", active: false },
  { icon: Settings, label: "Paramètres", active: false },
]

export function ClientSidebarScreen() {
  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-72 bg-gray-900 text-white flex flex-col">
        {/* Profile */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-4">
            <KoriaLogo size="md" variant="light" className="w-14 h-14 text-xl" />
            <div className="flex-1">
              <h2 className="font-bold">Amina Koffi</h2>
              <p className="text-gray-400 text-sm">+229 97 45 67 89</p>
            </div>
          </div>
        </div>
        
        {/* Menu */}
        <nav className="flex-1 py-4">
          {menuItems.map((item, index) => (
            <button 
              key={index}
              className={`w-full flex items-center gap-4 px-6 py-4 transition-colors ${
                item.active 
                  ? "bg-teal-500/20 text-teal-400 border-r-4 border-teal-400" 
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          ))}
        </nav>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-800">
          <button className="flex items-center gap-3 text-red-400 hover:text-red-300 transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </div>
      
      {/* Overlay preview */}
      <div className="flex-1 bg-black/50 relative">
        <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
          <X className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </div>
  )
}
