import { create } from 'zustand'

export type Platform = 'instagram' | 'facebook' | 'pinterest'

export interface SocialAccount {
  id: string
  platform: Platform
  username: string
  connected: boolean
  avatar?: string
}

export interface Post {
  id: string
  content: string
  hashtags: string[]
  platforms: Platform[]
  scheduledDate: Date
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  imageUrl?: string
  engagement?: {
    likes: number
    comments: number
    shares: number
  }
}

export interface ContentCategory {
  id: string
  name: string
  topics: string[]
}

interface AppState {
  accounts: SocialAccount[]
  posts: Post[]
  categories: ContentCategory[]
  addAccount: (account: SocialAccount) => void
  removeAccount: (id: string) => void
  addPost: (post: Post) => void
  updatePost: (id: string, post: Partial<Post>) => void
  deletePost: (id: string) => void
  addCategory: (category: ContentCategory) => void
  removeCategory: (id: string) => void
}

export const useStore = create<AppState>((set) => ({
  accounts: [
    {
      id: '1',
      platform: 'instagram',
      username: '@mybrand',
      connected: true,
      avatar: '📷',
    },
    {
      id: '2',
      platform: 'facebook',
      username: 'My Brand Page',
      connected: true,
      avatar: '👍',
    },
    {
      id: '3',
      platform: 'pinterest',
      username: 'MyBrand',
      connected: false,
      avatar: '📌',
    },
  ],
  posts: [],
  categories: [
    {
      id: '1',
      name: 'Technology',
      topics: ['AI', 'Web Development', 'Mobile Apps', 'Cloud Computing'],
    },
    {
      id: '2',
      name: 'Lifestyle',
      topics: ['Health', 'Fitness', 'Travel', 'Food'],
    },
    {
      id: '3',
      name: 'Business',
      topics: ['Marketing', 'Entrepreneurship', 'Finance', 'Productivity'],
    },
  ],
  addAccount: (account) =>
    set((state) => ({ accounts: [...state.accounts, account] })),
  removeAccount: (id) =>
    set((state) => ({
      accounts: state.accounts.filter((a) => a.id !== id),
    })),
  addPost: (post) => set((state) => ({ posts: [...state.posts, post] })),
  updatePost: (id, updatedPost) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === id ? { ...p, ...updatedPost } : p
      ),
    })),
  deletePost: (id) =>
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    })),
  addCategory: (category) =>
    set((state) => ({ categories: [...state.categories, category] })),
  removeCategory: (id) =>
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    })),
}))
