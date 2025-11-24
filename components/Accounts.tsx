'use client'

import { useState } from 'react'
import { useStore, SocialAccount, Platform } from '@/lib/store'
import { FiInstagram, FiFacebook, FiPlus, FiCheck, FiX } from 'react-icons/fi'
import { SiPinterest } from 'react-icons/si'

export default function Accounts() {
  const { accounts, addAccount, removeAccount } = useStore()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newAccount, setNewAccount] = useState({
    platform: 'instagram' as Platform,
    username: '',
  })

  const handleAddAccount = () => {
    if (!newAccount.username) {
      alert('Please enter a username')
      return
    }

    const account: SocialAccount = {
      id: Date.now().toString(),
      platform: newAccount.platform,
      username: newAccount.username,
      connected: true,
      avatar: newAccount.platform === 'instagram' ? '📷' : newAccount.platform === 'facebook' ? '👍' : '📌',
    }

    addAccount(account)
    setShowAddModal(false)
    setNewAccount({ platform: 'instagram', username: '' })
  }

  const getPlatformIcon = (platform: Platform) => {
    switch (platform) {
      case 'instagram':
        return <FiInstagram className="text-2xl text-pink-500" />
      case 'facebook':
        return <FiFacebook className="text-2xl text-blue-500" />
      case 'pinterest':
        return <SiPinterest className="text-2xl text-red-500" />
    }
  }

  const getPlatformColor = (platform: Platform) => {
    switch (platform) {
      case 'instagram':
        return 'border-pink-500 bg-pink-50'
      case 'facebook':
        return 'border-blue-500 bg-blue-50'
      case 'pinterest':
        return 'border-red-500 bg-red-50'
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Connected Accounts</h2>
          <p className="text-gray-600">Manage your social media accounts</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center space-x-2"
        >
          <FiPlus />
          <span>Add Account</span>
        </button>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((account) => (
          <div
            key={account.id}
            className={`bg-white rounded-xl shadow-md p-6 border-2 ${
              account.connected ? getPlatformColor(account.platform) : 'border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getPlatformIcon(account.platform)}
                <div>
                  <h3 className="font-bold text-gray-800 capitalize">{account.platform}</h3>
                  <p className="text-sm text-gray-600">{account.username}</p>
                </div>
              </div>
              <button
                onClick={() => removeAccount(account.id)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-t border-gray-200">
                <span className="text-sm text-gray-600">Status</span>
                <span
                  className={`flex items-center space-x-1 text-sm font-semibold ${
                    account.connected ? 'text-green-600' : 'text-gray-400'
                  }`}
                >
                  {account.connected ? (
                    <>
                      <FiCheck />
                      <span>Connected</span>
                    </>
                  ) : (
                    <span>Disconnected</span>
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-200">
                <span className="text-sm text-gray-600">Posts Published</span>
                <span className="text-sm font-semibold text-gray-800">
                  {Math.floor(Math.random() * 50) + 10}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-200">
                <span className="text-sm text-gray-600">Engagement Rate</span>
                <span className="text-sm font-semibold text-gray-800">
                  {(Math.random() * 5 + 2).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              {account.connected ? (
                <button className="w-full text-center text-sm text-gray-600 hover:text-primary font-semibold">
                  View Analytics
                </button>
              ) : (
                <button className="w-full bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition">
                  Reconnect Account
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Account Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Add Social Account</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Platform
                </label>
                <select
                  value={newAccount.platform}
                  onChange={(e) =>
                    setNewAccount({ ...newAccount, platform: e.target.value as Platform })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="pinterest">Pinterest</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={newAccount.username}
                  onChange={(e) =>
                    setNewAccount({ ...newAccount, username: e.target.value })
                  }
                  placeholder="Enter your username"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> You'll be redirected to authorize access to your account.
                  This is a demo, so the connection will be simulated.
                </p>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:border-primary hover:text-primary transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAccount}
                className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Platform Stats */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Platform Statistics</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg">
            <FiInstagram className="text-4xl text-pink-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-800 mb-1">
              {accounts.filter((a) => a.platform === 'instagram' && a.connected).length}
            </h4>
            <p className="text-sm text-gray-600">Instagram Accounts</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
            <FiFacebook className="text-4xl text-blue-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-800 mb-1">
              {accounts.filter((a) => a.platform === 'facebook' && a.connected).length}
            </h4>
            <p className="text-sm text-gray-600">Facebook Accounts</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
            <SiPinterest className="text-4xl text-red-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-800 mb-1">
              {accounts.filter((a) => a.platform === 'pinterest' && a.connected).length}
            </h4>
            <p className="text-sm text-gray-600">Pinterest Accounts</p>
          </div>
        </div>
      </div>
    </div>
  )
}
