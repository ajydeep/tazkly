# 🚀 Deployment Guide for Tazkly

This guide provides step-by-step instructions for deploying Tazkly to Railway and Vercel.

## 📋 Prerequisites

- GitHub account and repository
- Railway account (https://railway.app)
- Vercel account (https://vercel.com)
- Git installed locally

## 🚂 Railway Deployment (Backend + Database)

### Step 1: Setup Railway Project

1. Go to https://railway.app
2. Click "New Project"
3. Select "Provision PostgreSQL"
4. Wait for PostgreSQL to be provisioned

### Step 2: Configure PostgreSQL

Railway will automatically create a PostgreSQL database. The connection string will be available as `DATABASE_URL`.

### Step 3: Deploy Backend from GitHub

1. In your Railway project, click "New"
2. Select "GitHub Repo"
3. Connect your GitHub account if not already done
4. Select your repository
5. Select the `/server` directory as the root

### Step 4: Set Environment Variables

In the Railway dashboard, click on the Node service and go to Variables tab:

```
DATABASE_URL=<auto-filled from PostgreSQL>
JWT_SECRET=<generate a strong secret key>
NODE_ENV=production
CLIENT_URL=<your Vercel frontend URL - add this later>
PORT=5000
```

### Step 5: Generate JWT Secret

Run this in your terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and paste it as JWT_SECRET.

### Step 6: Deploy

Railway will auto-deploy when you push to main branch, or you can manually trigger deployment in the dashboard.

### Step 7: Get Backend URL

After deployment succeeds, find your backend URL in Railway:
- Go to your Node service
- Click "View Logs"
- You should see something like: `https://tazkly-api-prod.up.railway.app`

## 🌐 Vercel Deployment (Frontend)

### Step 1: Prepare Frontend

Ensure your frontend is configured:
```bash
cd client
npm run build  # Test build locally first
```

### Step 2: Push to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 3: Create Vercel Project

1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Select the repository

### Step 4: Configure Build Settings

In the Vercel import dialog:

**Framework:** Vite
**Root Directory:** ./client
**Build Command:** npm run build
**Output Directory:** dist

### Step 5: Set Environment Variables

Add these environment variables:

```
VITE_API_URL=<your Railway backend URL>
```

Example:
```
VITE_API_URL=https://tazkly-api-prod.up.railway.app
```

### Step 6: Deploy

Click "Deploy" and wait for the deployment to complete.

## 📝 Update Backend CLIENT_URL

After Vercel deployment completes, update the backend:

1. Go to Railway dashboard
2. Select your Node service
3. Go to Variables tab
4. Update CLIENT_URL to your Vercel URL
5. Redeploy by pushing a change or clicking deploy

Example:
```
CLIENT_URL=https://tazkly.vercel.app
```

## 🧪 Test Deployment

1. Visit your Vercel frontend URL
2. Sign up for a new account
3. Create a project
4. Add members and tasks
5. Check if everything works
6. Monitor logs on Railway and Vercel

## 🔍 Monitoring & Logs

### Railway
- Click on your service
- View "Logs" tab for application output
- Monitor database queries in PostgreSQL logs

### Vercel
- Go to "Deployments" tab
- Click on latest deployment
- View "Functions" or "Runtime Logs"

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check logs in Railway
# Common issues:
# - DATABASE_URL missing or invalid
# - JWT_SECRET not set
# - PORT conflicts
```

### Frontend showing 502 errors
- Verify VITE_API_URL is correct and accessible
- Check CORS settings in backend
- Ensure backend CLIENT_URL includes frontend URL

### Database connection issues
- Verify DATABASE_URL format
- Check PostgreSQL is running in Railway
- Ensure credentials are correct

### Migrations not running
```bash
# Run manually in Railway terminal if needed
npx prisma migrate deploy
```

## 🔒 Security Best Practices

1. **Never commit .env files** - Use .env.example
2. **Rotate JWT_SECRET** periodically
3. **Use strong passwords** for PostgreSQL
4. **Enable HTTPS** - Both services do this automatically
5. **Configure CORS properly** - Only allow your frontend domain
6. **Regular backups** - Set up Railway backups for PostgreSQL
7. **Monitor logs** - Watch for suspicious activity

## 📈 Scaling

### Database
- Railway allows upgrading PostgreSQL tier
- Scale in dashboard: Settings → Pricing Tier

### Backend
- Railway supports horizontal scaling
- Add more instances if needed

### Frontend
- Vercel auto-scales serverless functions

## 💰 Cost Estimates (as of 2024)

- **Railway PostgreSQL**: ~$5-10/month (hobby tier)
- **Railway Node.js**: ~$5-10/month (included usage)
- **Vercel Frontend**: Free tier usually sufficient

Total: ~$10-20/month for full stack

## 🔄 Continuous Deployment

Both Railway and Vercel support automatic deployment on GitHub push:

1. Connect GitHub repository
2. Select main/master branch
3. Auto-deploy on push enabled by default
4. Monitor builds in respective dashboards

## 📚 Additional Resources

- [Railway Documentation](https://docs.railway.app)
- [Vercel Documentation](https://vercel.com/docs)
- [Prisma Deployment](https://www.prisma.io/docs/guides/deployment)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section
2. Review logs on Railway/Vercel
3. Check GitHub issues
4. Verify all environment variables are set
5. Ensure database migrations are complete

---

**Happy Deploying! 🎉**
