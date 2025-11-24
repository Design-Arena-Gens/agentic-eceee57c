export interface GeneratedContent {
  content: string
  hashtags: string[]
}

const contentTemplates = {
  Technology: {
    AI: [
      "🤖 Exploring the future of AI and its impact on our daily lives. The possibilities are endless!",
      "💡 AI is revolutionizing how we work and create. Here's what you need to know about the latest trends.",
      "🚀 The intersection of AI and innovation is creating unprecedented opportunities.",
    ],
    'Web Development': [
      "💻 Building the web of tomorrow, one line of code at a time.",
      "🌐 Clean code, beautiful design, seamless experience. That's what web development is all about.",
      "✨ Creating digital experiences that users love. Here's our latest project!",
    ],
    'Mobile Apps': [
      "📱 Mobile-first isn't just a strategy, it's a necessity in today's digital world.",
      "🎯 Designing mobile experiences that delight users and drive engagement.",
      "🚀 From concept to launch: Building apps that make a difference.",
    ],
  },
  Lifestyle: {
    Health: [
      "🌿 Wellness isn't a destination, it's a journey. Here are some tips to get you started.",
      "💪 Taking care of your health is the best investment you can make.",
      "🧘‍♀️ Finding balance in a busy world. Small steps lead to big changes.",
    ],
    Fitness: [
      "💪 Strong body, strong mind. Here's your motivation for today!",
      "🏋️‍♂️ Progress, not perfection. Every workout counts!",
      "🔥 Pushing limits and breaking barriers. Let's crush those fitness goals!",
    ],
    Travel: [
      "✈️ Adventure awaits! Exploring new destinations and creating memories.",
      "🌍 Wanderlust and travel dreams. Where should we go next?",
      "📍 Discovering hidden gems and unforgettable experiences around the world.",
    ],
  },
  Business: {
    Marketing: [
      "📊 Data-driven marketing strategies that deliver real results.",
      "🎯 Connecting with your audience in meaningful ways. That's what marketing is all about.",
      "💼 Building brands that people love and trust.",
    ],
    Entrepreneurship: [
      "🚀 From idea to execution: The entrepreneur's journey.",
      "💡 Innovation meets execution. Here's how we're building something amazing.",
      "🌟 Taking risks, learning lessons, and building the future.",
    ],
    Finance: [
      "💰 Smart money moves for financial freedom.",
      "📈 Investment strategies that work in today's market.",
      "💵 Building wealth one decision at a time.",
    ],
  },
}

const hashtagSets = {
  Technology: {
    AI: ['#AI', '#ArtificialIntelligence', '#MachineLearning', '#Tech', '#Innovation', '#FutureTech', '#AITools', '#TechTrends'],
    'Web Development': ['#WebDev', '#WebDevelopment', '#Coding', '#Programming', '#Developer', '#WebDesign', '#Frontend', '#Backend'],
    'Mobile Apps': ['#MobileApp', '#AppDevelopment', '#iOS', '#Android', '#MobileTech', '#AppDesign', '#UX', '#UI'],
  },
  Lifestyle: {
    Health: ['#Health', '#Wellness', '#HealthyLiving', '#SelfCare', '#Mindfulness', '#HealthTips', '#WellnessJourney', '#HealthyLifestyle'],
    Fitness: ['#Fitness', '#Workout', '#FitnessMotivation', '#Gym', '#FitLife', '#Training', '#FitnessGoals', '#HealthyLife'],
    Travel: ['#Travel', '#Wanderlust', '#TravelBlogger', '#Adventure', '#Explore', '#TravelGram', '#Vacation', '#TravelPhotography'],
  },
  Business: {
    Marketing: ['#Marketing', '#DigitalMarketing', '#MarketingStrategy', '#ContentMarketing', '#SocialMediaMarketing', '#Branding', '#SMM', '#MarketingTips'],
    Entrepreneurship: ['#Entrepreneur', '#Startup', '#Business', '#Entrepreneurship', '#SmallBusiness', '#StartupLife', '#BusinessOwner', '#Success'],
    Finance: ['#Finance', '#Money', '#Investing', '#FinancialFreedom', '#WealthBuilding', '#PersonalFinance', '#Investment', '#FinanceTips'],
  },
}

export function generateContent(category: string, topic: string): GeneratedContent {
  const categoryTemplates = contentTemplates[category as keyof typeof contentTemplates]
  const categoryHashtags = hashtagSets[category as keyof typeof hashtagSets]

  if (!categoryTemplates || !categoryHashtags) {
    return {
      content: "Check out our latest update! 🚀",
      hashtags: ['#Update', '#News', '#Latest', '#Content', '#Social'],
    }
  }

  const topicTemplates = categoryTemplates[topic as keyof typeof categoryTemplates] as string[] | undefined
  const topicHashtags = categoryHashtags[topic as keyof typeof categoryHashtags] as string[] | undefined

  if (!topicTemplates || !topicHashtags || !Array.isArray(topicTemplates) || !Array.isArray(topicHashtags)) {
    return {
      content: "Check out our latest update! 🚀",
      hashtags: ['#Update', '#News', '#Latest', '#Content', '#Social'],
    }
  }

  const randomContent = topicTemplates[Math.floor(Math.random() * topicTemplates.length)]
  const shuffledHashtags = [...topicHashtags].sort(() => Math.random() - 0.5)
  const selectedHashtags = shuffledHashtags.slice(0, 5)

  return {
    content: randomContent,
    hashtags: selectedHashtags,
  }
}

export function generateViralHashtags(content: string): string[] {
  const baseHashtags = ['#Viral', '#Trending', '#ForYou', '#Explore', '#InstaGood']

  const keywords = content.toLowerCase().match(/\b\w+\b/g) || []
  const relevantKeywords = keywords
    .filter(word => word.length > 4)
    .slice(0, 3)
    .map(word => `#${word.charAt(0).toUpperCase() + word.slice(1)}`)

  return [...baseHashtags, ...relevantKeywords].slice(0, 8)
}
