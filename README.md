# 🚀 Smart AI Quiz System

A modern, dynamic, AI-powered quiz generator that creates customized quizzes in real-time based on user preferences. Built with a sleek Glassmorphism UI and powered by fast LLM inference.

![Live Demo Banner](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=netlify) 
![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)

🌐 **Live Demo:** [ai-quiz-system.netlify.app](https://ai-quiz-system.netlify.app)

---

## ✨ Features

- 🤖 **Groq Llama 3.1 Integration:** Ultra-fast real-time text generation for dynamic and non-repetitive quiz questions.
- 🛡️ **Serverless Security:** Cloudflare Worker Functions act as a secure proxy to hide and protect API keys from the client-side/frontend.
- 🎨 **Glassmorphism UI:** Beautiful, modern visual design with smooth transitions and responsive layouts for mobile and desktop screens.
- ⚡ **Instant Feedback:** Automated scoring system and detailed review after quiz completion.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Glassmorphism & Responsive Design), Vanilla JavaScript (ES6+)
- **AI Model:** Groq Llama 3.1 API
- **Backend / Security:** Cloudflare Workers (Serverless proxy)
- **Hosting & Deployment:** Netlify

---

## 🔒 Security Architecture

To prevent API key exposure in client-side code:
1. The frontend sends requests directly to a **Cloudflare Worker**.
2. The Cloudflare Worker securely attaches the `GROQ_API_KEY` stored in environment variables.
3. Worker fetches response from Groq API and returns data back to the frontend safely.

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/smart-ai-quiz-system.git](https://github.com/YOUR_USERNAME/smart-ai-quiz-system.git)
   9
