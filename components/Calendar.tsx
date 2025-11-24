'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from 'date-fns'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function Calendar() {
  const { posts } = useStore()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const startDayOfWeek = monthStart.getDay()
  const emptyDays = Array(startDayOfWeek).fill(null)

  const getPostsForDate = (date: Date) => {
    return posts.filter(post => isSameDay(new Date(post.scheduledDate), date))
  }

  const postsForSelectedDate = selectedDate ? getPostsForDate(selectedDate) : []

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Content Calendar</h2>
        <p className="text-gray-600">Plan and schedule your social media posts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">
              {format(currentMonth, 'MMMM yyyy')}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button
                onClick={() => setCurrentMonth(new Date())}
                className="px-4 py-2 hover:bg-gray-100 rounded-lg transition text-sm font-semibold"
              >
                Today
              </button>
              <button
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-semibold text-gray-600 text-sm py-2">
                {day}
              </div>
            ))}

            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square"></div>
            ))}

            {daysInMonth.map(day => {
              const dayPosts = getPostsForDate(day)
              const isSelected = selectedDate && isSameDay(day, selectedDate)
              const isToday = isSameDay(day, new Date())

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square p-2 border rounded-lg transition relative ${
                    isSelected
                      ? 'border-primary bg-primary text-white'
                      : isToday
                      ? 'border-secondary bg-secondary/10'
                      : 'border-gray-200 hover:border-primary hover:bg-gray-50'
                  }`}
                >
                  <div className="text-sm font-semibold">{format(day, 'd')}</div>
                  {dayPosts.length > 0 && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
                      {dayPosts.slice(0, 3).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : 'bg-primary'
                          }`}
                        ></div>
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Date Posts */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            {selectedDate ? format(selectedDate, 'MMM d, yyyy') : 'Select a date'}
          </h3>

          {selectedDate ? (
            postsForSelectedDate.length > 0 ? (
              <div className="space-y-4">
                {postsForSelectedDate.map(post => (
                  <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-800 mb-2 line-clamp-2">{post.content}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {post.hashtags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        {post.platforms.map((platform, i) => (
                          <span key={i} className="text-xs">
                            {platform === 'instagram' ? '📷' : platform === 'facebook' ? '👍' : '📌'}
                          </span>
                        ))}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.status === 'published' ? 'bg-green-100 text-green-600' :
                        post.status === 'scheduled' ? 'bg-blue-100 text-blue-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-sm">No posts scheduled for this day</p>
                <button className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition">
                  Schedule Post
                </button>
              </div>
            )
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-sm">Select a date to view scheduled posts</p>
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Posts */}
      <div className="mt-6 bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Upcoming Posts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts
            .filter(post => post.status === 'scheduled' && new Date(post.scheduledDate) >= new Date())
            .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
            .slice(0, 6)
            .map(post => (
              <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    {format(new Date(post.scheduledDate), 'MMM d, h:mm a')}
                  </span>
                  <div className="flex space-x-1">
                    {post.platforms.map((platform, i) => (
                      <span key={i} className="text-sm">
                        {platform === 'instagram' ? '📷' : platform === 'facebook' ? '👍' : '📌'}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-800 line-clamp-2">{post.content}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
