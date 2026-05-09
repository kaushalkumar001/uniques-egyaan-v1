# Deployment Guide for E-Gyan

Follow these steps to make your project live on Vercel.

## 1. Prepare your Repository
Since your project is not yet on GitHub, follow these steps:
1. Create a new repository on [GitHub](https://github.com/new).
2. Run these commands in your terminal:
   ```bash
   git init
   git add .
   git commit -m "Prepare for production"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

## 2. Connect to Vercel
1. Go to [Vercel](https://vercel.com/new).
2. Import your GitHub repository.
3. **IMPORTANT**: Before clicking "Deploy", open the **Environment Variables** section.

## 3. Configure Environment Variables
Add the following variables to Vercel:

| Variable | Value |
| :--- | :--- |
| `MONGODB_URI` | Your MongoDB Atlas Connection String |
| `CLOUDINARY_CLOUD_NAME` | `dpoxkgifi` |
| `CLOUDINARY_API_KEY` | `343867142352121` |
| `CLOUDINARY_API_SECRET` | `A3_F5t5bhWAyt6Q-75sLD8XnlIU` |
| `NEXTAUTH_SECRET` | `generate_a_random_string` (e.g., use `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | `https://your-app-name.vercel.app` |
| `GOOGLE_CLIENT_ID` | Your Google Client ID |
| `GOOGLE_CLIENT_SECRET` | Your Google Client Secret |

## 4. Update Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Edit your OAuth 2.0 Client ID.
3. Add your Vercel production URL to:
   - **Authorized JavaScript origins**: `https://your-app-name.vercel.app`
   - **Authorized redirect URIs**: `https://your-app-name.vercel.app/api/auth/callback/google`

## 5. Update MongoDB Atlas
1. Go to **Network Access** in MongoDB Atlas.
2. Ensure you have `0.0.0.0/0` whitelisted, or add Vercel's IP ranges (not recommended for beginners, `0.0.0.0/0` is easier).

## 6. Deploy!
Click **Deploy** on Vercel. Once finished, your site will be live!
