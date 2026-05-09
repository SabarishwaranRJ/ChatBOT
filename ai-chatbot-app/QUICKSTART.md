# Quick Start Guide

Get your AI chatbot running in 5 minutes!

## Step 1: Install Dependencies (1 min)

```bash
npm install
```

## Step 2: Set Up Supabase (2 min)

### Create Project
1. Go to https://supabase.com
2. Click "New Project"
3. Fill in details and create

### Run Database Schema
1. Dashboard → SQL Editor → New Query
2. Copy/paste contents of `supabase-schema.sql`
3. Click Run

### Get API Keys
1. Dashboard → Settings → API
2. Copy Project URL and anon key

## Step 3: Configure Environment (30 sec)

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

## Step 4: Run the App (30 sec)

```bash
npm run dev
```

Open http://localhost:3000

## Step 5: Create Account (1 min)

1. Click "Sign Up"
2. Enter email and password
3. Check email for verification link
4. Click link to verify
5. Return and sign in

## Done! 🎉

You now have a working AI chatbot with:
- ✅ User authentication
- ✅ Database storage
- ✅ CRUD operations
- ✅ Beautiful UI

### What's Next?

- Read README.md for customization
- Replace mock AI with real API
- Deploy to production
- Add your own features

### Need Help?

Check the Troubleshooting section in README.md
