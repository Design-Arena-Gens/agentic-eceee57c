'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { generateContent, generateViralHashtags } from '@/lib/contentGenerator'
import { FiInstagram, FiFacebook, FiImage, FiCalendar, FiZap, FiHash } from 'react-icons/fi'
import { SiPinterest } from 'react-icons/si'

export default function CreatePost() {
  const { categories, addPost, posts } = useStore()
  const [content, setContent] = useState('')
  const [hashtags, setHashtags] = useState<string[]>([])
  const [platforms, setPlatforms] = useState<('instagram' | 'facebook' | 'pinterest')[]>([])
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('')

  const handleGenerateContent = () => {
    if (!selectedCategory || !selectedTopic) {
      alert('Please select a category and topic first')
      return
    }

    const generated = generateContent(selectedCategory, selectedTopic)
    setContent(generated.content)
    setHashtags(generated.hashtags)
  }

  const handleGenerateHashtags = () => {
    if (!content) {
      alert('Please enter some content first')
      return
    }

    const viral = generateViralHashtags(content)
    setHashtags(viral)
  }

  const handlePlatformToggle = (platform: 'instagram' | 'facebook' | 'pinterest') => {
    if (platforms.includes(platform)) {
      setPlatforms(platforms.filter(p => p !== platform))
    } else {
      setPlatforms([...platforms, platform])
    }
  }

  const handleSubmit = (status: 'draft' | 'scheduled') => {
    if (!content) {
      alert('Please enter some content')
      return
    }

    if (platforms.length === 0) {
      alert('Please select at least one platform')
      return
    }

    if (status === 'scheduled' && (!scheduledDate || !scheduledTime)) {
      alert('Please select a date and time')
      return
    }

    const scheduledDateTime = status === 'scheduled'
      ? new Date(`${scheduledDate}T${scheduledTime}`)
      : new Date()

    const newPost = {
      id: Date.now().toString(),
      content,
      hashtags,
      platforms,
      scheduledDate: scheduledDateTime,
      status,
      engagement: {
        likes: 0,
        comments: 0,
        shares: 0,
      },
    }

    addPost(newPost)

    // Reset form
    setContent('')
    setHashtags([])
    setPlatforms([])
    setScheduledDate('')
    setScheduledTime('')
    setSelectedCategory('')
    setSelectedTopic('')

    alert(`Post ${status === 'draft' ? 'saved as draft' : 'scheduled'} successfully!`)
  }

  const currentCategory = categories.find(c => c.id === selectedCategory)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Post</h2>
        <p className="text-gray-600">Generate and schedule content for your social media</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Content Generator */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FiZap className="text-primary text-xl" />
              <h3 className="text-lg font-bold text-gray-800">AI Content Generator</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value)
                    setSelectedTopic('')
                  }}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Topic
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  disabled={!selectedCategory}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
                >
                  <option value="">Select topic</option>
                  {currentCategory?.topics.map((topic, i) => (
                    <option key={i} value={topic}>{topic}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerateContent}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center space-x-2"
            >
              <FiZap />
              <span>Generate Content</span>
            </button>
          </div>

          {/* Content Input */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Post Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post content here or use AI to generate..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={6}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-500">{content.length} characters</span>
              <button className="text-primary text-sm font-semibold hover:text-secondary">
                <FiImage className="inline mr-1" />
                Add Image
              </button>
            </div>
          </div>

          {/* Hashtags */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <FiHash className="text-primary text-xl" />
                <h3 className="text-lg font-bold text-gray-800">Hashtags</h3>
              </div>
              <button
                onClick={handleGenerateHashtags}
                className="text-sm font-semibold text-primary hover:text-secondary"
              >
                Generate Viral Hashtags
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {hashtags.map((tag, index) => (
                <div
                  key={index}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-2"
                >
                  <span>{tag}</span>
                  <button
                    onClick={() => setHashtags(hashtags.filter((_, i) => i !== index))}
                    className="text-primary hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <input
              type="text"
              placeholder="Add custom hashtag..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const value = e.currentTarget.value.trim()
                  if (value) {
                    const tag = value.startsWith('#') ? value : `#${value}`
                    setHashtags([...hashtags, tag])
                    e.currentTarget.value = ''
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Platform Selection */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Select Platforms</h3>

            <div className="space-y-3">
              <button
                onClick={() => handlePlatformToggle('instagram')}
                className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition ${
                  platforms.includes('instagram')
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-200 hover:border-pink-300'
                }`}
              >
                <FiInstagram className="text-2xl text-pink-500" />
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-800">Instagram</p>
                  <p className="text-xs text-gray-500">@mybrand</p>
                </div>
                {platforms.includes('instagram') && (
                  <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                )}
              </button>

              <button
                onClick={() => handlePlatformToggle('facebook')}
                className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition ${
                  platforms.includes('facebook')
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <FiFacebook className="text-2xl text-blue-500" />
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-800">Facebook</p>
                  <p className="text-xs text-gray-500">My Brand Page</p>
                </div>
                {platforms.includes('facebook') && (
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                )}
              </button>

              <button
                onClick={() => handlePlatformToggle('pinterest')}
                className={`w-full flex items-center space-x-3 p-4 border-2 rounded-lg transition ${
                  platforms.includes('pinterest')
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                <SiPinterest className="text-2xl text-red-500" />
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-800">Pinterest</p>
                  <p className="text-xs text-gray-500">MyBrand</p>
                </div>
                {platforms.includes('pinterest') && (
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FiCalendar className="text-primary text-xl" />
              <h3 className="text-lg font-bold text-gray-800">Schedule</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="space-y-3">
              <button
                onClick={() => handleSubmit('scheduled')}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
              >
                Schedule Post
              </button>
              <button
                onClick={() => handleSubmit('draft')}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:border-primary hover:text-primary transition"
              >
                Save as Draft
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
