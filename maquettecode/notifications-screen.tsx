"use client"

import { ChevronLeft, Bell, CheckCircle, Gift, AlertCircle, Clock } from "lucide-react"

const notifications = [
  {
    icon: CheckCircle,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-500",
    title: "Mission terminée",
    message: "Votre transfert de 10 000 F a été effectué avec succès",
    time: "Il y a 5 min",
    unread: true
  },
  {
    icon: Bell,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    title: "Mission acceptée",
    message: "L'agent Mathieu a accepté votre demande",
    time: "Il y a 15 min",
    unread: true
  },
  {
    icon: Gift,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-500",
    title: "Parrainage",
    message: "Invitez un ami et gagnez 500 F de réduction",
    time: "Il y a 2h",
    unread: true
  },
  {
    icon: AlertCircle,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-500",
    title: "Rappel",
    message: "Complétez votre profil pour une meilleure expérience",
    time: "Hier",
    unread: false
  },
  {
    icon: Bell,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    title: "Bienvenue sur Koria",
    message: "Bienvenue ! Effectuez votre premier transfert",
    time: "3 mars",
    unread: false
  },
]

export function ClientNotificationsScreen() {
  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Notifications</h1>
        </div>
        <button className="text-sm text-teal-500 font-medium">Tout marquer lu</button>
      </div>
      
      {/* List */}
      <div className="flex-1 overflow-auto">
        {notifications.map((notif, index) => (
          <div 
            key={index} 
            className={`flex items-start gap-4 px-6 py-4 border-b border-gray-100 ${
              notif.unread ? "bg-teal-50/50" : "bg-white"
            }`}
          >
            <div className={`w-10 h-10 ${notif.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
              <notif.icon className={`w-5 h-5 ${notif.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-gray-900 text-sm">{notif.title}</h3>
                {notif.unread && (
                  <span className="w-2 h-2 bg-teal-500 rounded-full" />
                )}
              </div>
              <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{notif.message}</p>
              <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {notif.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
