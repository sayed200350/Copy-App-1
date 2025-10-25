# Setup Guide - DesignFast Marketplace

This guide will help you set up your DesignFast marketplace from scratch.

## Prerequisites

Before you begin, ensure you have:
- ✅ Node.js 18+ installed
- ✅ PostgreSQL database (local or hosted)
- ✅ Stripe account (for payments)
- ✅ Text editor or IDE

## Step 1: Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database (Required)
DATABASE_URL="postgresql://username:password@localhost:5432/designfast"

# NextAuth (Required)
NEXTAUTH_SECRET="generate-a-random-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Stripe (Required for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email (Optional - for notifications)
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"
```

### Getting Your Keys:

#### Database URL
**Option 1 - Local PostgreSQL:**
```bash
# Install PostgreSQL (macOS)
brew install postgresql
brew services start postgresql

# Create database
createdb designfast

# Your DATABASE_URL will be:
# postgresql://your_username@localhost:5432/designfast
```

**Option 2 - Hosted (Recommended for production):**
- [Railway](https://railway.app) - Free tier available
- [Supabase](https://supabase.com) - Free tier available
- [Neon](https://neon.tech) - Free tier available

Copy the connection string to `DATABASE_URL`

#### NextAuth Secret
Generate a secure random string:
```bash
openssl rand -base64 32
```

#### Stripe Keys
1. Go to [stripe.com](https://stripe.com) and create an account
2. In the Dashboard, go to Developers > API keys
3. Copy the **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
4. Copy the **Secret key** → `STRIPE_SECRET_KEY`

For webhook secret (for local development):
```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhooks/stripe
# Copy the webhook signing secret to STRIPE_WEBHOOK_SECRET
```

#### Email (Optional)
1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. Copy to `RESEND_API_KEY`

## Step 2: Database Setup

Run migrations to create database tables:

```bash
npx prisma migrate dev --name init
```

This will:
- Create all database tables
- Generate Prisma Client

## Step 3: Seed Sample Data

Populate your database with sample templates and an admin user:

```bash
npm run db:seed
```

This creates:
- **Admin user**: `admin@designfast.com` / `admin123`
- **6 sample templates** across different categories
- **6 categories** (SaaS, Dashboards, E-commerce, Portfolio, Marketing, Admin Panels)

## Step 4: Start Development Server

```bash
whsec_992aecd254ed574663f4fc80c6762bc97ffefa8bfeda374f8b092c1740ef05d1
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Test the Application

### 1. Browse Templates
- Visit the homepage
- Click "Browse Templates"
- Filter by category or tier

### 2. Create User Account
- Click "Sign Up"
- Create a test account
- Login with your credentials

### 3. Test Checkout (Test Mode)
- Select a template
- Click "Buy Now"
- Use Stripe test card: `4242 4242 4242 4242`
- Any future expiry date
- Any 3-digit CVC
- Any ZIP code

### 4. Access Admin Panel
- Logout from your user account
- Login as admin: `admin@designfast.com` / `admin123`
- Click "Admin" in navigation
- Manage templates, view sales

## Database Management

View and edit database with Prisma Studio:

```bash
npx prisma studio
```

This opens a web interface at [http://localhost:5555](http://localhost:5555)

## Common Issues & Solutions

### Issue: "Can't reach database server"
**Solution**: 
- Check if PostgreSQL is running
- Verify `DATABASE_URL` is correct
- For hosted databases, check if IP is whitelisted

### Issue: "Module not found"
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Prisma Client not found"
**Solution**:
```bash
npx prisma generate
```

### Issue: Stripe webhook not working
**Solution**: 
- Make sure Stripe CLI is running: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
- Copy the webhook secret shown in terminal to `.env`
- Restart your dev server

### Issue: Images not loading
**Solution**:
- The sample templates use Unsplash images
- Check your internet connection
- Update image URLs in Prisma Studio if needed

## Next Steps

### Customize Your Marketplace

1. **Branding**
   - Update colors in `tailwind.config.ts`
   - Replace "DesignFast" with your brand name
   - Add your logo

2. **Add Real Templates**
   - Login as admin
   - Go to Admin → Templates
   - Create new templates with actual files

3. **File Storage**
   - Set up AWS S3, Vercel Blob, or similar
   - Update `/app/api/download/[id]/route.ts`

4. **Email Notifications**
   - Configure Resend API key
   - Implement email templates
   - Update webhook to send confirmation emails

5. **Custom Domain**
   - Deploy to Vercel
   - Add your custom domain
   - Update `NEXTAUTH_URL`

### Deploy to Production

1. **Database**: Use hosted PostgreSQL (Railway, Supabase, or Neon)
2. **Deploy**: Push to GitHub and deploy on Vercel
3. **Environment Variables**: Set all env vars in Vercel dashboard
4. **Stripe Webhook**: Create webhook in Stripe dashboard pointing to `https://yourdomain.com/api/webhooks/stripe`
5. **DNS**: Point your domain to Vercel

## Project Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:seed` - Seed database with sample data
- `npx prisma studio` - Open database GUI
- `npx prisma migrate dev` - Create new migration

## Getting Help

- Check the README.md for detailed documentation
- Review the code comments for implementation details
- Open an issue on GitHub for bugs or questions

## Production Checklist

Before going live:

- [ ] Change admin password
- [ ] Set strong `NEXTAUTH_SECRET`
- [ ] Use production Stripe keys
- [ ] Set up production database
- [ ] Configure file storage (S3/Blob)
- [ ] Set up production webhook
- [ ] Add email notifications
- [ ] Test complete checkout flow
- [ ] Add terms and privacy policy content
- [ ] Set up SSL certificate (handled by Vercel)
- [ ] Add Google Analytics or similar
- [ ] Test on mobile devices
- [ ] Set up error monitoring (Sentry)

## Support

For additional help:
- 📧 Email: support@designfast.com
- 📚 Documentation: See README.md
- 🐛 Issues: GitHub Issues

---

**Congratulations!** Your DesignFast marketplace is now set up and ready for customization. 🎉

