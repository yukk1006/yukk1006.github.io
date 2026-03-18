import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Dev Log",
  description: "A clean and minimalist tech blog.",
  cleanUrls: true,
  appearance: 'dark', // Enable dark mode optionally
  themeConfig: {
    logo: '', // No logo for a cleaner text-first look
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Posts', link: '/posts/first-post' }
    ],
    sidebar: [
      {
        text: 'Recent Posts',
        items: [
          { text: 'Hello World', link: '/posts/first-post' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yukk1006' }
    ],
    footer: {
      message: 'Focused on clarity and minimalism.',
      copyright: 'Copyright © 2024 yukk1006'
    },
    search: {
      provider: 'local' // Clean local search
    }
  }
})
