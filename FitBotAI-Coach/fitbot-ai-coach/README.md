Aura AI - Free Stack

Quick start (local):
1. Create a Git repo and copy the `frontend/` and `api/` folders into it.
2. Create a Supabase project and enable email auth. Note your SUPABASE_URL and SUPABASE_ANON_KEY.
3. Get a Hugging Face Inference API token: https://huggingface.co/settings/tokens (free tier available).
4. Create a `.env` file with the env variables below.
5. Frontend: cd frontend && npm install && npm run dev
6. Deploy: push to GitHub and connect to Vercel. Vercel will auto-deploy the `/frontend` for static site and `/api` as serverless functions.

Required env vars (for local `.env`):
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
HF_API_KEY=your_huggingface_token
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

Notes:
- This scaffold uses a lightweight chat UI and saves conversation history to Supabase.
- Hugging Face free tier has rate limits and model availability; replace with OpenAI if you have paid credits.
