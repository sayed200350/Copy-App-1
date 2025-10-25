# 🚀 Quick Reference Card

A quick reference for common tasks in your DesignFast marketplace.

## 📋 Essential Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Build for production
npm run start            # Start production server

# Database
npx prisma studio        # Open database GUI (http://localhost:5555)
npx prisma migrate dev   # Create & run new migration
npx prisma generate      # Regenerate Prisma Client
npm run db:seed          # Seed sample data

# Stripe (Local Development)
stripe login                                              # Login to Stripe CLI
stripe listen --forward-to localhost:3000/api/webhooks/stripe  # Forward webhooks
```

## 🔑 Default Credentials

```
Admin Account:
Email: admin@designfast.com
Password: admin123

Stripe Test Card:
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
```

## 🛣️ Important Routes

```
Public:
/                       - Homepage
/templates              - Browse templates
/templates/[id]         - Template details
/categories             - Browse categories
/login                  - Login page
/register               - Register page

User (Protected):
/dashboard              - User dashboard & purchases

Admin (Admin Only):
/admin                  - Admin dashboard
/admin/templates        - Manage templates
/admin/templates/new    - Create template
```

## 🔧 Common Tasks

### Create New Template
1. Login as admin
2. Go to `/admin/templates`
3. Click "Add Template"
4. Fill in details
5. Click "Create Template"

### Test Purchase Flow
1. Browse to any template
2. Click "Buy Now"
3. Use test card: `4242 4242 4242 4242`
4. Complete checkout
5. Check dashboard for download

### View Database
```bash
npx prisma studio
```
Navigate to http://localhost:5555

### Reset Database
```bash
npx prisma migrate reset  # ⚠️ Deletes all data
npm run db:seed           # Restore sample data
```

## 📂 Key Files

```
Configuration:
.env                           - Environment variables
prisma/schema.prisma           - Database schema
next.config.js                 - Next.js config
tailwind.config.ts             - Tailwind config

Authentication:
lib/auth.ts                    - NextAuth config
app/api/auth/[...nextauth]/    - Auth API
middleware.ts                  - Route protection

Payments:
lib/stripe.ts                  - Stripe client
app/api/checkout/route.ts      - Checkout API
app/api/webhooks/stripe/       - Webhook handler

Templates:
app/templates/page.tsx         - Template listing
app/templates/[id]/page.tsx    - Template detail
app/api/download/[id]/         - Download handler

Admin:
app/admin/                     - Admin pages
app/api/admin/templates/       - Admin API
```

## 🔐 Environment Variables

```env
# Required
DATABASE_URL                          # PostgreSQL connection
NEXTAUTH_SECRET                       # Random secret
NEXTAUTH_URL                          # App URL
STRIPE_SECRET_KEY                     # Stripe secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY    # Stripe public key
STRIPE_WEBHOOK_SECRET                 # Webhook secret

# Optional
RESEND_API_KEY                        # Email service
EMAIL_FROM                            # Sender email
```

## 🐛 Quick Fixes

### Dependencies Issue
```bash
rm -rf node_modules package-lock.json
npm install
```

### Prisma Client Missing
```bash
npx prisma generate
```

### Database Connection Error
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
# Try connection with Prisma Studio
npx prisma studio
```

### Build Errors
```bash
# Clean build
rm -rf .next
npm run build
```

## 📊 Database Schema Quick Reference

```typescript
User {
  id: string
  email: string
  name: string?
  password: string
  role: UserRole (USER | ADMIN)
}

Template {
  id: string
  title: string
  description: string
  price: number
  tier: TemplateTier (BASIC | PRO)
  categoryId: string
  thumbnail: string
  featured: boolean
}

Purchase {
  id: string
  userId: string
  templateId: string
  stripePaymentId: string
  amount: number
  purchaseDate: DateTime
}

Download {
  id: string
  userId: string
  templateId: string
  downloadDate: DateTime
}
```

## 🎨 Customization Quick Tips

### Change Primary Color
`tailwind.config.ts` → Modify `primary` color values

### Update Brand Name
Search & replace "DesignFast" across all files

### Add New Category
```bash
npx prisma studio
# Navigate to Category model
# Click "Add record"
# Enter name and slug
```

### Adjust Pricing
Update template prices in admin panel or Prisma Studio

## 🚀 Deployment Checklist

```
Pre-Deployment:
[ ] Set up production database
[ ] Get production Stripe keys
[ ] Configure .env for production
[ ] Test build locally: npm run build

Deployment:
[ ] Push code to GitHub
[ ] Import to Vercel
[ ] Add environment variables
[ ] Deploy
[ ] Run migrations on production DB

Post-Deployment:
[ ] Set up Stripe production webhook
[ ] Test complete purchase flow
[ ] Change admin password
[ ] Add custom domain (optional)
```

## 📱 Test Scenarios

### Test User Registration
1. Go to `/register`
2. Create account
3. Verify redirect to dashboard

### Test Purchase
1. Login as user
2. Go to template detail
3. Click "Buy Now"
4. Complete Stripe checkout
5. Verify purchase in dashboard

### Test Admin Functions
1. Login as admin
2. Create template
3. Edit template
4. Delete template
5. View analytics

### Test Download
1. Purchase template (or use existing)
2. Go to dashboard
3. Click "Download"
4. Verify download starts

## 🔍 Debugging Tips

### Check Logs
```bash
# Development logs in terminal
# Vercel: Check function logs in dashboard
# Stripe: Check webhook logs in dashboard
```

### Database Queries
```bash
# View generated SQL
npx prisma studio
# Or add logging in Prisma client
```

### API Testing
```bash
# Use Bruno, Insomnia, or Postman
# Or use curl:
curl http://localhost:3000/api/templates
```

## 📞 Support Resources

- **Documentation**: README.md, SETUP.md, DEPLOYMENT.md
- **Database GUI**: npx prisma studio
- **Stripe Dashboard**: https://dashboard.stripe.com
- **Vercel Dashboard**: https://vercel.com/dashboard

## ⚡ Performance Tips

1. Use `next/image` for all images
2. Enable caching in API routes
3. Use Prisma query optimization
4. Implement pagination for large lists
5. Add loading states everywhere

## 🎯 Common Workflows

### Adding a New Feature
1. Design database changes (if needed)
2. Create migration: `npx prisma migrate dev`
3. Update API routes
4. Create/update components
5. Test thoroughly
6. Deploy

### Updating Template Prices
1. Login as admin
2. Navigate to admin/templates
3. Click "Edit" on template
4. Update price
5. Save changes

### Managing Users
1. Use Prisma Studio: `npx prisma studio`
2. Navigate to User model
3. View, edit, or delete users
4. Or create admin UI for this

---

**Keep this file handy for quick reference!** 📌

For detailed explanations, refer to:
- README.md (Full documentation)
- SETUP.md (Setup guide)
- DEPLOYMENT.md (Deployment guide)
- PROJECT_COMPLETE.md (Project overview)

