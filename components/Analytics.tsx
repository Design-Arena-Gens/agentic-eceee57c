'use client'

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { FiTrendingUp, FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi'

export default function Analytics() {
  const engagementData = [
    { date: 'Jan 15', instagram: 4000, facebook: 2400, pinterest: 2400 },
    { date: 'Jan 16', instagram: 3000, facebook: 1398, pinterest: 2210 },
    { date: 'Jan 17', instagram: 2000, facebook: 9800, pinterest: 2290 },
    { date: 'Jan 18', instagram: 2780, facebook: 3908, pinterest: 2000 },
    { date: 'Jan 19', instagram: 1890, facebook: 4800, pinterest: 2181 },
    { date: 'Jan 20', instagram: 2390, facebook: 3800, pinterest: 2500 },
    { date: 'Jan 21', instagram: 3490, facebook: 4300, pinterest: 2100 },
  ]

  const platformData = [
    { name: 'Instagram', value: 45, color: '#E1306C' },
    { name: 'Facebook', value: 35, color: '#1877F2' },
    { name: 'Pinterest', value: 20, color: '#E60023' },
  ]

  const topPosts = [
    {
      content: 'Exploring the future of AI and its impact on our daily lives. The possibilities are endless!',
      platform: 'instagram',
      likes: 1240,
      comments: 89,
      shares: 45,
      reach: 15200,
    },
    {
      content: 'Building the web of tomorrow, one line of code at a time.',
      platform: 'facebook',
      likes: 890,
      comments: 67,
      shares: 34,
      reach: 12400,
    },
    {
      content: 'Mobile-first isn\'t just a strategy, it\'s a necessity in today\'s digital world.',
      platform: 'pinterest',
      likes: 756,
      comments: 45,
      shares: 28,
      reach: 9800,
    },
  ]

  const stats = [
    {
      label: 'Total Engagement',
      value: '24.5K',
      change: '+12.5%',
      icon: FiTrendingUp,
      color: 'bg-blue-500',
    },
    {
      label: 'Total Likes',
      value: '18.2K',
      change: '+8.3%',
      icon: FiHeart,
      color: 'bg-pink-500',
    },
    {
      label: 'Comments',
      value: '4.8K',
      change: '+15.2%',
      icon: FiMessageCircle,
      color: 'bg-purple-500',
    },
    {
      label: 'Shares',
      value: '1.5K',
      change: '+22.1%',
      icon: FiShare2,
      color: 'bg-green-500',
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Analytics</h2>
        <p className="text-gray-600">Track your social media performance</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Engagement Trends */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Engagement Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="instagram" stroke="#E1306C" strokeWidth={2} />
              <Line type="monotone" dataKey="facebook" stroke="#1877F2" strokeWidth={2} />
              <Line type="monotone" dataKey="pinterest" stroke="#E60023" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Distribution */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Platform Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {platformData.map((platform, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: platform.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{platform.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-800">{platform.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Top Performing Posts</h3>

        <div className="space-y-4">
          {topPosts.map((post, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-primary transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p className="text-gray-800 mb-3">{post.content}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">
                      {post.platform === 'instagram' ? '📷' : post.platform === 'facebook' ? '👍' : '📌'}
                    </span>
                    <span className="text-sm text-gray-600 capitalize">{post.platform}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-pink-500 mb-1">
                    <FiHeart />
                    <span className="text-sm font-semibold">{post.likes.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">Likes</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-purple-500 mb-1">
                    <FiMessageCircle />
                    <span className="text-sm font-semibold">{post.comments}</span>
                  </div>
                  <p className="text-xs text-gray-500">Comments</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-green-500 mb-1">
                    <FiShare2 />
                    <span className="text-sm font-semibold">{post.shares}</span>
                  </div>
                  <p className="text-xs text-gray-500">Shares</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-blue-500 mb-1">
                    <FiTrendingUp />
                    <span className="text-sm font-semibold">{post.reach.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">Reach</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement by Time */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Best Times to Post</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Instagram</p>
            <p className="text-2xl font-bold text-gray-800">9 AM - 12 PM</p>
            <p className="text-xs text-gray-500 mt-2">Highest engagement</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Facebook</p>
            <p className="text-2xl font-bold text-gray-800">1 PM - 4 PM</p>
            <p className="text-xs text-gray-500 mt-2">Highest engagement</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Pinterest</p>
            <p className="text-2xl font-bold text-gray-800">8 PM - 11 PM</p>
            <p className="text-xs text-gray-500 mt-2">Highest engagement</p>
          </div>
        </div>
      </div>
    </div>
  )
}
