'use client'

import { useStore } from '@/lib/store'
import { FiTrendingUp, FiUsers, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

export default function Dashboard() {
  const { posts, accounts } = useStore()

  const stats = [
    {
      label: 'Total Posts',
      value: posts.length,
      icon: FiCalendar,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      label: 'Published',
      value: posts.filter(p => p.status === 'published').length,
      icon: FiCheckCircle,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      label: 'Scheduled',
      value: posts.filter(p => p.status === 'scheduled').length,
      icon: FiCalendar,
      color: 'bg-purple-500',
      change: '+15%',
    },
    {
      label: 'Connected Accounts',
      value: accounts.filter(a => a.connected).length,
      icon: FiUsers,
      color: 'bg-orange-500',
      change: '100%',
    },
  ]

  const engagementData = [
    { name: 'Mon', likes: 240, comments: 45, shares: 20 },
    { name: 'Tue', likes: 320, comments: 60, shares: 35 },
    { name: 'Wed', likes: 280, comments: 52, shares: 28 },
    { name: 'Thu', likes: 410, comments: 75, shares: 45 },
    { name: 'Fri', likes: 380, comments: 68, shares: 40 },
    { name: 'Sat', likes: 450, comments: 85, shares: 55 },
    { name: 'Sun', likes: 390, comments: 70, shares: 42 },
  ]

  const performanceData = [
    { platform: 'Instagram', posts: 45, engagement: 4200 },
    { platform: 'Facebook', posts: 38, engagement: 3800 },
    { platform: 'Pinterest', posts: 32, engagement: 2900 },
  ]

  const recentPosts = posts.slice(0, 5)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here's what's happening with your social media.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white text-xl" />
                </div>
                <span className="text-green-500 text-sm font-semibold">{stat.change}</span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Engagement Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Engagement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="likes" stroke="#6366f1" strokeWidth={2} />
              <Line type="monotone" dataKey="comments" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="shares" stroke="#ec4899" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Likes</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Comments</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Shares</span>
            </div>
          </div>
        </div>

        {/* Platform Performance */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Platform Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="engagement" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Recent Posts</h3>
          <button className="text-primary hover:text-secondary text-sm font-semibold">
            View All
          </button>
        </div>

        {recentPosts.length === 0 ? (
          <div className="text-center py-12">
            <FiCalendar className="text-gray-300 text-6xl mx-auto mb-4" />
            <p className="text-gray-500">No posts yet. Create your first post to get started!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:border-primary transition">
                <div className="flex-1">
                  <p className="text-gray-800 mb-2">{post.content}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {post.hashtags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      post.status === 'published' ? 'bg-green-100 text-green-600' :
                      post.status === 'scheduled' ? 'bg-blue-100 text-blue-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {post.status}
                    </span>
                    <span>{new Date(post.scheduledDate).toLocaleDateString()}</span>
                    <div className="flex space-x-2">
                      {post.platforms.map((platform, i) => (
                        <span key={i} className="text-xs">
                          {platform === 'instagram' ? '📷' : platform === 'facebook' ? '👍' : '📌'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
