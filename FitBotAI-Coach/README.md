# FitBot AI Coach (React + Vercel + Supabase + Hugging Face)

FitBot AI Coach is a lightweight web app that acts as your personal AI-powered fitness coach. It’s built entirely on a free tech stack with modern frontend, serverless backend, and AI integration.

---

## 🚀 One-Click Deploy

Click the button below to deploy your own copy of this app to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kaustubh-ko/fitbot-ai-coach&project-name=fitbot-ai-coach&repository-name=fitbot-ai-coach)

---

## 🛠️ Local Development

### 1. Clone the repo
```bash
git clone https://github.com/Kaustubh-ko/fitbot-ai-coach.git
cd fitbot-ai-coach
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file and add:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
HUGGINGFACE_API_KEY=your_huggingface_api_key
```

### 4. Run locally
```bash
npm run dev
```

App will be available at `http://localhost:3000`.

---

## 📦 Stack
- **Frontend**: React (Next.js) + Tailwind CSS  
- **Database & Auth**: Supabase (free tier)  
- **Hosting & Functions**: Vercel (free tier)  
- **AI Models**: Hugging Face Inference API (free tier)  

---

## 🔒 Optional: Rate Limiting
You can extend the `api/chat.js` serverless function with middleware to limit requests per user/IP to prevent abuse.

---

## 📖 License
MIT License. Free for personal or commercial use.
