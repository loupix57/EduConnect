import { useState } from 'react'

interface SidebarProps {
  currentView: string
  onViewChange: (view: string) => void
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
    { id: 'classes', label: 'Mes classes', icon: '🏫' },
    { id: 'assignments', label: 'Devoirs', icon: '📝' },
    { id: 'resources', label: 'Ressources', icon: '📚' },
    { id: 'calendar', label: 'Calendrier', icon: '📅' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'attendance', label: 'Présences', icon: '✅' },
    { id: 'reports', label: 'Rapports', icon: '📈' }
  ]

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 bg-gray-50 overflow-y-auto">
        <div className="flex flex-col flex-grow">
          <nav className="flex-1 px-2 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full text-left transition-colors ${
                  currentView === item.id
                    ? 'bg-primary-100 text-primary-900'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}