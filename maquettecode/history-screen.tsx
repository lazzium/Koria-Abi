"use client"

import { ChevronLeft, ArrowRightLeft, CheckCircle, XCircle, Clock } from "lucide-react"

const transactions = [
  { 
    type: "Transfert",
    from: "MTN",
    to: "Celtis",
    amount: "10 000",
    fee: "200",
    date: "Aujourd'hui, 14:35",
    status: "done",
    agent: "Agent Mathieu"
  },
  { 
    type: "Transfert",
    from: "Moov",
    to: "MTN",
    amount: "25 000",
    fee: "400",
    date: "Hier, 10:22",
    status: "done",
    agent: "Agent Carine"
  },
  { 
    type: "Dépôt",
    from: "Espèces",
    to: "MTN",
    amount: "50 000",
    fee: "0",
    date: "5 mars, 16:45",
    status: "done",
    agent: "Agent Kofi"
  },
  { 
    type: "Transfert",
    from: "MTN",
    to: "Celtis",
    amount: "15 000",
    fee: "250",
    date: "3 mars, 09:15",
    status: "cancelled",
    agent: "Agent Paul"
  },
]

export function ClientHistoryScreen() {
  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white flex items-center gap-3 p-4 border-b border-gray-100">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Historique</h1>
      </div>
      
      {/* Stats */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-500">Missions</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-teal-500">11</p>
            <p className="text-xs text-gray-500">Terminées</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-500">1</p>
            <p className="text-xs text-gray-500">Annulées</p>
          </div>
        </div>
      </div>
      
      {/* List */}
      <div className="flex-1 overflow-auto px-4 py-4 space-y-3">
        {transactions.map((tx, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                tx.status === "done" ? "bg-teal-100" : "bg-red-100"
              }`}>
                <ArrowRightLeft className={`w-5 h-5 ${
                  tx.status === "done" ? "text-teal-500" : "text-red-500"
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">{tx.type}</h3>
                  <span className={`text-sm font-bold ${
                    tx.status === "done" ? "text-gray-900" : "text-red-500"
                  }`}>
                    {tx.amount} F
                  </span>
                </div>
                <p className="text-xs text-gray-500">{tx.from} vers {tx.to}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">{tx.date}</span>
                  <span className={`flex items-center gap-1 text-xs ${
                    tx.status === "done" ? "text-teal-500" : "text-red-500"
                  }`}>
                    {tx.status === "done" ? (
                      <><CheckCircle className="w-3 h-3" /> Terminée</>
                    ) : (
                      <><XCircle className="w-3 h-3" /> Annulée</>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
