# Deployment Guide

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel:**
- Automatic deployments from Git
- Built-in environment variables
- Free SSL certificates
- Excellent for React/Vite apps

**Steps:**

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Set environment variables:
   - Go to your project on vercel.com
   - Settings → Environment Variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

5. Redeploy for env vars to take effect:
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

**Steps:**

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy via Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

3. Or drag & drop:
   - Go to netlify.com
   - Drag the `dist/` folder to deploy

4. Set environment variables:
   - Site settings → Environment variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Option 3: GitHub Pages

**Note:** GitHub Pages is for static sites. Your app will work, but you'll need to handle routing.

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Add to package.json:
   ```json
   {
     "homepage": "https://yourusername.github.io/ai-chatbot-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. **Important:** You'll need to set env vars differently for GitHub Pages:
   - Store in repository secrets
   - Or use a config file (not recommended for API keys)

### Option 4: AWS Amplify

1. Install Amplify CLI:
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. Initialize:
   ```bash
   amplify init
   ```

3. Add hosting:
   ```bash
   amplify add hosting
   ```

4. Deploy:
   ```bash
   amplify publish
   ```

### Option 5: Docker

**Dockerfile:**

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**

```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

**Build and run:**

```bash
docker build -t ai-chatbot .
docker run -p 8080:80 ai-chatbot
```

## Environment Variables in Production

### Vercel
```bash
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

### Netlify
```bash
netlify env:set VITE_SUPABASE_URL "your_value"
netlify env:set VITE_SUPABASE_ANON_KEY "your_value"
```

### Environment File (Not Recommended)
Never commit `.env` to Git. Use platform-specific environment variable management.

## Post-Deployment Checklist

- [ ] Test authentication (signup/login)
- [ ] Verify database connections work
- [ ] Check all CRUD operations
- [ ] Test on mobile devices
- [ ] Verify environment variables loaded
- [ ] Check browser console for errors
- [ ] Test all routes/pages
- [ ] Verify SSL certificate is active
- [ ] Set up custom domain (optional)

## Custom Domain Setup

### Vercel
1. Go to project settings
2. Domains → Add domain
3. Follow DNS configuration steps

### Netlify
1. Domain settings → Add custom domain
2. Configure DNS records as shown

## Performance Optimization

### 1. Enable Compression

Most platforms do this automatically, but verify:
- Gzip/Brotli compression enabled
- Asset caching headers set

### 2. Supabase Performance

**Enable Connection Pooling:**
- Dashboard → Database → Connection Pooling
- Use pooled connection string for better performance

**Database Indexes:**
Already included in schema, but verify:
```sql
-- Check indexes
SELECT * FROM pg_indexes WHERE tablename = 'messages';
```

### 3. Frontend Optimization

**Code Splitting:**
Already handled by Vite, but you can add route-based splitting:

```javascript
import { lazy, Suspense } from 'react';

const ChatInterface = lazy(() => import('./components/ChatInterface'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChatInterface />
    </Suspense>
  );
}
```

**Image Optimization:**
If you add images, use:
- WebP format
- Lazy loading
- Proper sizing

## Security Best Practices

### 1. API Keys
- ✅ Use environment variables
- ✅ Never commit `.env` to Git
- ❌ Don't expose in client-side code
- ✅ Use Supabase anon key (safe for client)

### 2. Supabase Security
- ✅ Row Level Security enabled (already done)
- ✅ Email verification required
- ✅ Rate limiting on auth endpoints

### 3. HTTPS
- ✅ Always use HTTPS in production
- ✅ Most platforms provide free SSL

### 4. Content Security Policy

Add to index.html:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
               font-src 'self' https://fonts.gstatic.com;">
```

## Monitoring & Analytics

### Error Tracking

**Sentry Integration:**
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

### Analytics

**Google Analytics:**
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## Backup & Recovery

### Database Backups

Supabase automatically backs up your database:
- Daily backups retained for 7 days (Free tier)
- Point-in-time recovery available (Pro tier)

**Manual Backup:**
```bash
# Export SQL
pg_dump -h db.xxx.supabase.co -U postgres -d postgres > backup.sql
```

### Data Export

Add export functionality to your app:

```javascript
const exportConversations = async () => {
  const convs = await conversationService.getAll();
  const blob = new Blob([JSON.stringify(convs, null, 2)], 
                        { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'conversations.json';
  a.click();
};
```

## Troubleshooting Production Issues

### Issue: "Failed to fetch"
- Check CORS settings in Supabase
- Verify API URL is correct
- Check browser console for errors

### Issue: Environment variables not working
- Ensure variables start with `VITE_`
- Redeploy after setting env vars
- Check platform-specific env var syntax

### Issue: 404 on refresh
- Configure platform for SPA routing
- Vercel: Add `vercel.json` with rewrites
- Netlify: Add `_redirects` file

## Cost Estimation

### Free Tier (Good for starting)
- **Vercel/Netlify:** Free for personal projects
- **Supabase:** 500MB database, 50MB file storage, 2GB bandwidth
- **Total:** $0/month

### Scaling Up
- **Supabase Pro:** $25/month (8GB database, 100GB bandwidth)
- **Vercel Pro:** $20/month (if you exceed free limits)
- **Total:** ~$45/month for moderate traffic

## Production Checklist

- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] RLS policies enabled
- [ ] Email verification working
- [ ] HTTPS enabled
- [ ] Custom domain configured (optional)
- [ ] Error tracking set up
- [ ] Analytics added
- [ ] Performance tested
- [ ] Mobile tested
- [ ] Backup strategy in place
- [ ] Monitoring configured

---

Your app is now production-ready! 🚀
