'use client'

import { useState } from 'react'
import { FiSave, FiBell, FiLock, FiUser, FiCreditCard } from 'react-icons/fi'

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    postPublished: true,
    scheduledReminder: true,
  })

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    company: 'My Company',
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Settings</h2>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <div className="max-w-4xl space-y-6">
        {/* Profile Settings */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-6">
            <FiUser className="text-primary text-xl" />
            <h3 className="text-xl font-bold text-gray-800">Profile Information</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Company
              </label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center space-x-2">
              <FiSave />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-6">
            <FiBell className="text-primary text-xl" />
            <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Email Notifications</p>
                <p className="text-sm text-gray-600">Receive updates via email</p>
              </div>
              <button
                onClick={() =>
                  setNotifications({ ...notifications, email: !notifications.email })
                }
                className={`relative w-12 h-6 rounded-full transition ${
                  notifications.email ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition transform ${
                    notifications.email ? 'translate-x-6' : ''
                  }`}
                ></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Push Notifications</p>
                <p className="text-sm text-gray-600">Receive browser notifications</p>
              </div>
              <button
                onClick={() =>
                  setNotifications({ ...notifications, push: !notifications.push })
                }
                className={`relative w-12 h-6 rounded-full transition ${
                  notifications.push ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition transform ${
                    notifications.push ? 'translate-x-6' : ''
                  }`}
                ></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Post Published</p>
                <p className="text-sm text-gray-600">Notify when posts are published</p>
              </div>
              <button
                onClick={() =>
                  setNotifications({
                    ...notifications,
                    postPublished: !notifications.postPublished,
                  })
                }
                className={`relative w-12 h-6 rounded-full transition ${
                  notifications.postPublished ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition transform ${
                    notifications.postPublished ? 'translate-x-6' : ''
                  }`}
                ></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-semibold text-gray-800">Scheduled Reminders</p>
                <p className="text-sm text-gray-600">Remind about upcoming scheduled posts</p>
              </div>
              <button
                onClick={() =>
                  setNotifications({
                    ...notifications,
                    scheduledReminder: !notifications.scheduledReminder,
                  })
                }
                className={`relative w-12 h-6 rounded-full transition ${
                  notifications.scheduledReminder ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition transform ${
                    notifications.scheduledReminder ? 'translate-x-6' : ''
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-6">
            <FiLock className="text-primary text-xl" />
            <h3 className="text-xl font-bold text-gray-800">Security</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Current Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition">
              Update Password
            </button>
          </div>
        </div>

        {/* Billing Settings */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-6">
            <FiCreditCard className="text-primary text-xl" />
            <h3 className="text-xl font-bold text-gray-800">Billing & Subscription</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm opacity-90">Current Plan</p>
                  <p className="text-2xl font-bold">Free Plan</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold">$0</p>
                  <p className="text-sm opacity-90">per month</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>✓ Up to 3 social accounts</li>
                <li>✓ 30 scheduled posts per month</li>
                <li>✓ Basic analytics</li>
              </ul>
            </div>

            <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
              Upgrade to Pro
            </button>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-3">Payment Method</h4>
              <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    CARD
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">•••• •••• •••• 4242</p>
                    <p className="text-xs text-gray-500">Expires 12/25</p>
                  </div>
                </div>
                <button className="text-sm text-primary font-semibold hover:text-secondary">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
