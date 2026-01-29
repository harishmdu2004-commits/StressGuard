# StressGuard Setup Guide

## Quick Start

### 1. Environment Variables Setup
Add these variables to your Vercel project:

**Supabase Configuration:**
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

**Groq AI Configuration:**
- `GROQ_API_KEY` - Your Groq API key (already configured)

### 2. Database Setup

Run the following SQL migrations in your Supabase SQL editor:

```sql
-- From /scripts/001-create-tables.sql
CREATE TABLE IF NOT EXISTS stress_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  questionnaire_score INTEGER,
  stress_level TEXT CHECK (stress_level IN ('low', 'medium', 'high')),
  stress_percentage INTEGER CHECK (stress_percentage >= 0 AND stress_percentage <= 100),
  questionnaire_data JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE stress_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own stress results" 
  ON stress_results FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own stress results" 
  ON stress_results FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own stress results" 
  ON stress_results FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own stress results" 
  ON stress_results FOR DELETE 
  USING (auth.uid() = user_id);

CREATE INDEX idx_stress_results_user_id ON stress_results(user_id);
CREATE INDEX idx_stress_results_created_at ON stress_results(created_at DESC);
```

### 3. Authentication Flow

**Sign Up:**
1. User creates account with email/password
2. Verification email sent to user
3. User clicks verification link
4. Session established → Redirected to `/dashboard`

**Login:**
1. User enters email and password
2. Session created in Supabase
3. User redirected to `/dashboard`

**Sign Out:**
1. Click sign out button in navigation
2. Session cleared
3. User redirected to home page

### 4. Features Enabled

✅ **Authentication** - Supabase Auth with email/password
✅ **AI Chatbot** - Groq API with Llama 3.3 70B model
✅ **Stress Assessment** - Comprehensive questionnaire (72 points)
✅ **Dashboard** - User's assessment history and progress
✅ **Session Management** - Middleware for automatic session refresh

## Testing Checklist

- [ ] Sign up with new email
- [ ] Verify email and confirm account
- [ ] Login with created account
- [ ] Take stress assessment
- [ ] Chat with AI assistant
- [ ] View assessment results on dashboard
- [ ] Sign out and verify redirect

## Troubleshooting

### Login/Signup Not Working
- Verify Supabase URL and ANON_KEY are set
- Check that database tables exist
- Look for error messages in browser console

### Chat Not Responding
- Verify GROQ_API_KEY is set
- Check API rate limits
- Look for errors in server logs

### Assessment Not Saving
- Ensure user is authenticated
- Verify stress_results table exists with correct schema
- Check RLS policies are properly configured

## Project Structure

```
├── app/
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected user dashboard
│   ├── chat/              # AI chatbot interface
│   ├── questionnaire/     # Stress assessment
│   ├── api/
│   │   ├── chat/          # AI streaming endpoint
│   │   └── auth/          # Auth callbacks and signout
│   └── page.tsx           # Landing page
├── components/
│   ├── auth-guard.tsx     # Auth protection wrapper
│   ├── chat/              # Chat components
│   └── questionnaire/     # Form components
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Browser client
│   │   ├── server.ts      # Server client
│   │   └── middleware.ts  # Session refresh
│   └── questionnaire-data.ts
├── middleware.ts          # Global session middleware
└── scripts/               # Database migrations
```
