import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@designfast.com' },
    update: {},
    create: {
      email: 'admin@designfast.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })
  console.log('Created admin user:', admin.email)

  // Create categories
  const categories = [
    { name: 'SaaS Landing Pages', slug: 'saas-landing' },
    { name: 'Dashboard Templates', slug: 'dashboards' },
    { name: 'E-commerce', slug: 'ecommerce' },
    { name: 'Portfolio', slug: 'portfolio' },
    { name: 'Marketing Pages', slug: 'marketing' },
    { name: 'Admin Panels', slug: 'admin-panels' },
  ]

  const createdCategories = []
  for (const category of categories) {
    const created = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
    createdCategories.push(created)
    console.log('Created category:', created.name)
  }

  // Create sample templates
  const templates = [
    {
      title: 'Modern SaaS Landing Page',
      description: 'Beautiful, conversion-optimized landing page template perfect for SaaS products.',
      longDescription: 'A fully responsive landing page template featuring hero section, feature highlights, pricing tables, testimonials, and CTA sections. Built with modern best practices and optimized for conversions.',
      price: 29.00,
      tier: 'BASIC',
      categoryId: createdCategories[0].id,
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/saas-landing',
      featured: true,
      tags: ['react', 'nextjs', 'tailwind'],
    },
    {
      title: 'Analytics Dashboard Pro',
      description: 'Comprehensive dashboard template with charts, tables, and real-time data visualization.',
      longDescription: 'Professional dashboard template featuring advanced charts, data tables, widgets, and analytics. Includes dark mode, responsive design, and customizable components.',
      price: 79.00,
      tier: 'PRO',
      categoryId: createdCategories[1].id,
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/analytics-dashboard',
      featured: true,
      tags: ['react', 'typescript', 'charts'],
    },
    {
      title: 'E-commerce Store Template',
      description: 'Complete e-commerce solution with product listings, cart, and checkout.',
      longDescription: 'Full-featured e-commerce template including product catalog, shopping cart, checkout flow, user authentication, and order management. Stripe integration ready.',
      price: 49.00,
      tier: 'PRO',
      categoryId: createdCategories[2].id,
      thumbnail: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/ecommerce',
      featured: true,
      tags: ['nextjs', 'stripe', 'ecommerce'],
    },
    {
      title: 'Creative Portfolio Template',
      description: 'Stunning portfolio template to showcase your work and projects.',
      longDescription: 'Modern portfolio template with project galleries, about section, contact form, and blog. Perfect for designers, developers, and creative professionals.',
      price: 19.00,
      tier: 'BASIC',
      categoryId: createdCategories[3].id,
      thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/portfolio',
      featured: false,
      tags: ['react', 'portfolio', 'animation'],
    },
    {
      title: 'Marketing Agency Landing',
      description: 'Professional landing page template for marketing agencies and consultants.',
      longDescription: 'Eye-catching landing page designed for marketing agencies, featuring services section, case studies, team profiles, and contact forms.',
      price: 39.00,
      tier: 'BASIC',
      categoryId: createdCategories[4].id,
      thumbnail: 'https://images.unsplash.com/photo-1553830591-d8632a99e6ff?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/agency',
      featured: false,
      tags: ['landing', 'marketing', 'tailwind'],
    },
    {
      title: 'Enterprise Admin Panel',
      description: 'Robust admin panel template with advanced features and user management.',
      longDescription: 'Enterprise-grade admin panel with role-based access control, user management, data tables, reports, and comprehensive settings. Built for scalability.',
      price: 99.00,
      tier: 'PRO',
      categoryId: createdCategories[5].id,
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      demoUrl: 'https://demo.example.com/admin-panel',
      featured: true,
      tags: ['admin', 'enterprise', 'rbac'],
    },
  ]

  for (const template of templates) {
    const created = await prisma.template.upsert({
      where: { 
        id: 'seed-' + template.title.toLowerCase().replace(/\s+/g, '-')
      },
      update: {},
      create: {
        ...template,
        id: 'seed-' + template.title.toLowerCase().replace(/\s+/g, '-'),
      },
    })
    console.log('Created template:', created.title)
  }

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

