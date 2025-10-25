# Deployment Guide

This guide covers deploying your DesignFast marketplace to production.

## Recommended Stack

- **Hosting**: Vercel (optimized for Next.js)
- **Database**: Railway, Supabase, or Neon
- **Storage**: Vercel Blob or AWS S3
- **Email**: Resend
- **Payments**: Stripe (production mode)

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Production database
- Production Stripe account
- Domain name (optional)

## Step 1: Prepare Your Repository

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a GitHub repository and push:
```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

## Step 2: Set Up Production Database

### Option A: Railway (Recommended)

1. Go to [railway.app](https://railway.app)
2. Create new project → "Provision PostgreSQL"
3. Copy the connection string
4. This will be your `DATABASE_URL`

### Option B: Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy the connection string (use "connection pooling" for better performance)
5. Replace `[YOUR-PASSWORD]` with your actual password

### Option C: Neon

1. Go to [neon.tech](https://neon.tech)
2. Create new project
3. Copy the connection string from dashboard

## Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login

2. Click "Add New Project"

3. Import your GitHub repository

4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:

Click "Environment Variables" and add:

```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-generated-secret
NEXTAUTH_URL=https://your-domain.vercel.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_... (you'll get this after webhook setup)
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@yourdomain.com
```

6. Click "Deploy"

## Step 4: Run Database Migrations

After deployment, run migrations on your production database:

### Method 1: Using Vercel CLI

```bash
npm i -g vercel
vercel login
vercel env pull
npx prisma migrate deploy
npx prisma db seed
```

### Method 2: Using Prisma Cloud

1. Connect to your database
2. Run migrations manually

### Method 3: Direct Connection

```bash
# Temporarily set DATABASE_URL to production
export DATABASE_URL="your-production-database-url"
npx prisma migrate deploy
npm run db:seed
```

## Step 5: Configure Stripe Production Webhook

1. Go to Stripe Dashboard → Developers → Webhooks

2. Click "Add endpoint"

3. Enter endpoint URL:
   ```
   https://your-domain.vercel.app/api/webhooks/stripe
   ```

4. Select events to listen to:
   - `checkout.session.completed`

5. Click "Add endpoint"

6. Copy the "Signing secret"

7. Add it to Vercel environment variables:
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add `STRIPE_WEBHOOK_SECRET` with the signing secret
   - Redeploy your application

## Step 6: Set Up File Storage

### Option A: Vercel Blob (Easiest)

1. In Vercel Dashboard, go to your project
2. Go to Storage → Create Database → Blob
3. Copy the `BLOB_READ_WRITE_TOKEN`
4. Add to environment variables
5. Update `/app/api/download/[id]/route.ts` to use Vercel Blob

Example code for Vercel Blob:
```typescript
import { put, del } from '@vercel/blob'

// Upload file
const blob = await put(filename, file, { access: 'public' })

// Download file
const response = await fetch(blob.url)
```

### Option B: AWS S3

1. Create AWS account and S3 bucket
2. Create IAM user with S3 access
3. Get access key and secret
4. Add to environment variables:
   ```
   AWS_ACCESS_KEY_ID=...
   AWS_SECRET_ACCESS_KEY=...
   AWS_REGION=us-east-1
   AWS_S3_BUCKET=your-bucket-name
   ```
5. Update download endpoint to fetch from S3

Example code for S3:
```typescript
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})
```

## Step 7: Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Go to Settings → Domains
3. Add your domain
4. Update DNS records as instructed by Vercel
5. Update `NEXTAUTH_URL` environment variable to your custom domain
6. Redeploy

## Step 8: Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your sending domain
3. Create API key
4. Add `RESEND_API_KEY` to environment variables
5. Implement email sending logic

Example email code:
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: process.env.EMAIL_FROM!,
  to: user.email,
  subject: 'Purchase Confirmation',
  html: '<p>Thank you for your purchase!</p>',
})
```

## Step 9: Post-Deployment Tasks

### 1. Change Admin Password
```bash
# Connect to production database
npx prisma studio
# Update admin user password
```

### 2. Test Complete Flow
- [ ] Browse templates
- [ ] Register new account
- [ ] Purchase template (use real card in test mode first)
- [ ] Download template
- [ ] Login as admin
- [ ] Create new template
- [ ] Check analytics

### 3. Security Checklist
- [ ] Strong `NEXTAUTH_SECRET`
- [ ] Production Stripe keys
- [ ] Webhook secrets configured
- [ ] Database not publicly accessible
- [ ] Environment variables secured
- [ ] Admin password changed
- [ ] HTTPS enabled (automatic with Vercel)

### 4. Monitoring Setup (Optional)

Add error tracking with Sentry:
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

Add analytics:
- Google Analytics
- Vercel Analytics
- Plausible

## Ongoing Maintenance

### Update Dependencies
```bash
npm update
npm audit fix
```

### Database Backups
- Railway: Automatic daily backups
- Supabase: Point-in-time recovery
- Neon: Automatic backups
- Manual: Use `pg_dump` for extra safety

### Monitor Performance
- Vercel Analytics Dashboard
- Stripe Dashboard for payments
- Database query performance

### Regular Tasks
- Review and respond to user issues
- Add new templates regularly
- Update documentation
- Monitor error logs
- Check webhook deliveries in Stripe

## Scaling Considerations

As your marketplace grows:

1. **Database**: Upgrade to larger plan or use connection pooling
2. **CDN**: Use Vercel's built-in CDN for static assets
3. **Caching**: Implement Redis for session storage
4. **Search**: Add Algolia or similar for better search
5. **Background Jobs**: Use Vercel Cron or Inngest for async tasks

## Rollback Strategy

If something goes wrong:

1. **Vercel**: Go to Deployments → Select previous deployment → Promote
2. **Database**: Restore from backup
3. **Environment Variables**: Check audit log in Vercel settings

## Cost Estimation

### Free Tier (Hobby Projects)
- Vercel: Free for personal projects
- Railway: $5/month (with free credits)
- Supabase: Free tier (up to 500MB)
- Resend: 3,000 emails/month free
- **Total**: ~$5-10/month

### Production (Small Business)
- Vercel Pro: $20/month
- Database: $10-20/month
- Storage: $5-10/month
- Email: $10/month
- **Total**: ~$45-60/month

### Stripe Fees
- 2.9% + $0.30 per successful charge
- No monthly fees

## Troubleshooting

### Build Fails on Vercel
- Check build logs
- Verify all dependencies in `package.json`
- Test build locally: `npm run build`
- Check TypeScript errors

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check if database accepts connections from Vercel IP
- Use connection pooling for better reliability

### Webhook Not Receiving Events
- Check Stripe Dashboard → Developers → Webhooks → Attempts
- Verify webhook URL is correct
- Check Vercel function logs
- Ensure webhook secret is correct

### Images Not Loading
- Check Next.js image domains in `next.config.js`
- Verify image URLs are accessible
- Check Vercel function logs for errors

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Railway Documentation](https://docs.railway.app)

## Success! 🎉

Your DesignFast marketplace is now live in production. Monitor your deployment and iterate based on user feedback.

Remember to:
- Keep dependencies updated
- Monitor error logs
- Back up your database regularly
- Test new features in staging first
- Keep environment variables secure

Good luck with your marketplace! 🚀

