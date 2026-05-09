# Neural Chat - AI Chatbot Application

A modern, full-stack AI chatbot application built with React and Supabase, featuring user authentication, persistent conversations, and a stunning futuristic UI.

## 🚀 Features

- **User Authentication**: Secure signup/login with Supabase Auth
- **Persistent Conversations**: All chats saved to PostgreSQL database
- **Real-time CRUD Operations**: Create, read, update, and delete conversations
- **AI Integration**: Mock AI responses (ready for real API integration)
- **Responsive Design**: Works beautifully on desktop and mobile
- **Modern UI**: Distinctive design with gradients, animations, and custom styling
- **Row-Level Security**: Database policies ensure users only see their own data

## 📁 Project Structure

```
ai-chatbot-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Auth.jsx              # Authentication component
│   │   ├── Auth.css              # Auth styles
│   │   ├── ChatInterface.jsx     # Main chat interface
│   │   └── ChatInterface.css     # Chat styles
│   ├── lib/
│   │   ├── supabase.js           # Supabase client config
│   │   ├── database.js           # CRUD operations
│   │   └── ai.js                 # AI service (mock/real)
│   ├── styles/
│   │   └── global.css            # Global styles
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── .env.example                  # Environment template
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── supabase-schema.sql           # Database schema
└── README.md
```

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Backend**: Supabase (PostgreSQL + Auth)
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Lucide React
- **Fonts**: Syne (display), JetBrains Mono (monospace)

## 📋 Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works fine)

## 🚀 Setup Instructions

### 1. Clone or Download the Project

```bash
cd ai-chatbot-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

#### Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - Name: `neural-chat` (or your choice)
   - Database Password: Create a strong password
   - Region: Choose closest to you
5. Click "Create new project" and wait for setup to complete

#### Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql`
4. Paste it into the SQL editor
5. Click **Run** or press `Ctrl/Cmd + Enter`
6. You should see "Success. No rows returned" - this is correct!

#### Get Your API Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Find these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (a long string starting with `eyJ...`)

### 4. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 5. Start the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 👤 Using the Application

### First Time Setup

1. **Sign Up**: Click "Sign Up" tab, enter email and password (min 6 characters)
2. **Check Email**: Supabase will send a confirmation email
3. **Verify**: Click the link in the email to verify your account
4. **Sign In**: Return to the app and sign in with your credentials

### Using the Chat

1. **Create Conversation**: Click "New Chat" button
2. **Send Message**: Type in the input box and press Enter or click Send
3. **View Response**: AI will respond (currently mock responses)
4. **Manage Conversations**: 
   - Click conversation in sidebar to switch
   - Hover and click trash icon to delete
5. **Sign Out**: Click "Sign Out" at bottom of sidebar

## 🔧 Customization

### Integrating Real AI

Replace the mock AI service in `src/lib/ai.js`:

**OpenAI Example:**
```bash
npm install openai
```

```javascript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY
});

export const aiService = {
  async generateResponse(message) {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
    });
    return response.choices[0].message.content;
  }
};
```

**Anthropic Claude Example:**
```bash
npm install @anthropic-ai/sdk
```

```javascript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY
});

export const aiService = {
  async generateResponse(message) {
    const response = await anthropic.messages.create({
      model: "claude-3-sonnet-20240229",
      max_tokens: 1024,
      messages: [{ role: "user", content: message }],
    });
    return response.content[0].text;
  }
};
```

### Changing Theme Colors

Edit CSS variables in `src/styles/global.css`:

```css
:root {
  --color-accent-1: #00f0ff;  /* Cyan */
  --color-accent-2: #ff00e5;  /* Magenta */
  --color-accent-3: #7000ff;  /* Purple */
}
```

### Database Schema

The app uses three main tables:

1. **conversations**: Stores chat conversations
2. **messages**: Stores individual messages
3. **user_preferences**: Stores user settings (optional)

All tables have Row Level Security (RLS) enabled to ensure data privacy.

## 🔒 Security Features

- **Authentication**: Supabase Auth with email verification
- **Row Level Security**: Users can only access their own data
- **Environment Variables**: Sensitive keys stored in `.env`
- **Password Requirements**: Minimum 6 characters enforced

## 🐛 Troubleshooting

### "Missing Supabase environment variables"
- Make sure `.env` file exists and has correct values
- Restart dev server after changing `.env`

### "Invalid login credentials"
- Check email is verified (check spam folder)
- Ensure password is correct
- Try password reset in Supabase dashboard

### Database errors
- Verify schema was run successfully in Supabase SQL Editor
- Check RLS policies are enabled
- Ensure you're signed in with verified account

### Styling issues
- Clear browser cache
- Check browser console for errors
- Ensure all CSS files are imported

## 📦 Building for Production

```bash
npm run build
```

Output will be in `dist/` folder. Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist/` folder to Netlify
- **Static hosting**: Upload `dist/` contents

Remember to set environment variables in your hosting platform!

## 🎨 Design Philosophy

This app features a **bold, futuristic aesthetic** with:
- Gradient accents (cyan, magenta, purple)
- Custom typography (Syne + JetBrains Mono)
- Smooth animations and transitions
- Mesh gradient backgrounds
- Glowing effects and shadows

Designed to stand out from generic AI chat interfaces!

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions welcome! Some ideas:
- Add message editing
- Implement conversation search
- Add file upload support
- Integrate real AI APIs
- Add conversation sharing
- Theme customization UI

## 💡 Next Steps

1. **Production API**: Replace mock AI with real API
2. **Backend Proxy**: Move API calls to backend for security
3. **Streaming**: Implement streaming responses
4. **Voice Input**: Add speech-to-text
5. **Export Chats**: Download conversations as PDF/TXT
6. **Themes**: Add light/dark theme toggle

---

Built with ❤️ using React and Supabase
