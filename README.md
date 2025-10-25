# DesignFast - Template Marketplace SaaS

A production-ready template marketplace platform built with Next.js 14, similar to designfast.co. Features user authentication, Stripe payments, template downloads, and admin management.

## Features

- 🎨 Beautiful, modern UI with Tailwind CSS
- 🔐 User authentication with NextAuth.js
- 💳 Stripe payment integration
- 📦 Secure template downloads
- 👤 User dashboard for purchases
- 🛠️ Admin panel for template management
- 📊 Sales analytics and reporting
- 🎯 Category-based browsing
- 🔍 Search and filter functionality
- 📱 Fully responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or hosted)
- Stripe account
- Email service (Resend recommended)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Copy the `.env.example` file to `.env` and fill in your environment variables:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_SECRET`: Random secret for NextAuth
- `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)
- `STRIPE_SECRET_KEY`: Stripe secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `RESEND_API_KEY`: Email service API key

3. Set up the database:

```bash
npx prisma migrate dev
npx prisma db seed
```

This will create the database tables and seed with sample data including:
- Admin user: `admin@designfast.com` / `admin123`
- 6 sample templates across different categories

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
/app
  /(auth)          # Authentication pages (login, register)
  /(marketplace)   # Public marketplace pages
  /(dashboard)     # User dashboard
  /(admin)         # Admin panel
  /api             # API routes
/components
  /ui              # shadcn/ui components
  /marketplace     # Marketplace-specific components
  /admin           # Admin panel components
  /dashboard       # Dashboard components
/lib               # Utility functions and configurations
/prisma            # Database schema and migrations
```

## Key Features Explained

### Authentication

Users can register and login with email/password. Admin users have access to the admin panel for managing templates.

### Payments

Stripe Checkout is integrated for secure payments. After successful payment, users get instant access to download templates.

### Template Management

Admins can:
- Create new templates
- Edit existing templates
- Delete templates
- Set pricing and tier (Basic/Pro)
- Mark templates as featured
- Upload thumbnails and set demo URLs

### User Dashboard

Users can:
- View all purchased templates
- Download templates (tracked in database)
- See purchase history
- Access demo URLs

## Stripe Webhook Setup

For production, set up a webhook in your Stripe dashboard:

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select events: `checkout.session.completed`
4. Copy the webhook secret to `STRIPE_WEBHOOK_SECRET` in `.env`

For local development, use Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Database

Use a hosted PostgreSQL service:
- Railway
- Supabase
- Neon
- PlanetScale

### File Storage

For production template files, use:
- AWS S3
- Vercel Blob
- CloudFlare R2

Update the download endpoint in `/app/api/download/[id]/route.ts` to fetch from your storage solution.

## Customization

### Branding

- Update colors in `tailwind.config.ts` and `app/globals.css`
- Replace "DesignFast" with your brand name across files
- Update logo and favicon

### Email Templates

Email sending is configured but needs templates. Update `/lib/email.ts` (to be created) with your email service logic.

### Adding New Categories

```bash
npx prisma studio
```

Use Prisma Studio to add new categories directly to the database.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio
- `npx prisma migrate dev` - Create new migration

## Security Considerations

- All sensitive routes are protected with middleware
- Passwords are hashed with bcrypt
- Stripe handles payment security
- Download URLs can be made time-limited (TODO)
- Rate limiting recommended for production

## Future Enhancements

- Email notifications (purchase confirmations)
- User reviews and ratings
- Bundle pricing
- Affiliate system
- License key management
- Template previews
- Search with Algolia
- Dark mode toggle

## Support

For issues and questions, please open a GitHub issue.

## License

This project is open source and available under the MIT License.

