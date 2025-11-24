'use client'

import { FiHome, FiCalendar, FiEdit, FiBarChart2, FiSettings, FiUsers } from 'react-icons/fi'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FiHome },
    { id: 'calendar', label: 'Calendar', icon: FiCalendar },
    { id: 'create', label: 'Create Post', icon: FiEdit },
    { id: 'accounts', label: 'Accounts', icon: FiUsers },
    { id: 'analytics', label: 'Analytics', icon: FiBarChart2 },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ]

  return (
    <div className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          SocialHub
        </h1>
        <p className="text-xs text-gray-400 mt-1">Social Media Manager</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gray-800 rounded-lg p-4">
          <p className="text-sm font-semibold mb-2">Upgrade to Pro</p>
          <p className="text-xs text-gray-400 mb-3">
            Unlock unlimited posts and advanced analytics
          </p>
          <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  )
}
