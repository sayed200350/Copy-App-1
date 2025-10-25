/**
 * Sample Template ZIP Generator
 * Creates placeholder ZIP files for testing
 * 
 * Usage: npx tsx scripts/create-sample-templates.ts
 */

import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import AdmZip from 'adm-zip'

const templates = [
  {
    id: 'template-1',
    name: 'saas-landing',
    title: 'Modern SaaS Landing Page',
    files: {
      'README.md': '# Modern SaaS Landing Page\n\nA beautiful, conversion-optimized landing page template.\n\n## Features\n- Responsive design\n- Hero section\n- Feature highlights\n- Pricing tables\n- Testimonials\n\n## Tech Stack\n- React\n- Next.js\n- Tailwind CSS',
      'index.html': '<!DOCTYPE html>\n<html>\n<head>\n  <title>SaaS Landing Page</title>\n</head>\n<body>\n  <h1>Modern SaaS Landing Page Template</h1>\n  <p>Premium landing page template for your SaaS product.</p>\n</body>\n</html>',
      'package.json': '{\n  "name": "saas-landing",\n  "version": "1.0.0",\n  "dependencies": {\n    "react": "^18.0.0",\n    "next": "^14.0.0"\n  }\n}'
    }
  },
  {
    id: 'template-2',
    name: 'analytics-dashboard',
    title: 'Analytics Dashboard Pro',
    files: {
      'README.md': '# Analytics Dashboard Pro\n\nComprehensive dashboard with charts and data visualization.\n\n## Features\n- Real-time charts\n- Data tables\n- Dark mode\n- Responsive\n\n## Tech Stack\n- React\n- TypeScript\n- Chart.js',
      'index.html': '<!DOCTYPE html>\n<html>\n<head>\n  <title>Analytics Dashboard</title>\n</head>\n<body>\n  <h1>Analytics Dashboard Pro</h1>\n  <p>Professional dashboard template with advanced features.</p>\n</body>\n</html>'
    }
  },
  {
    id: 'template-3',
    name: 'ecommerce-store',
    title: 'E-commerce Store Template',
    files: {
      'README.md': '# E-commerce Store\n\nComplete e-commerce solution with cart and checkout.\n\n## Features\n- Product catalog\n- Shopping cart\n- Checkout flow\n- Stripe integration ready\n\n## Tech Stack\n- Next.js\n- Stripe\n- Tailwind CSS'
    }
  },
  {
    id: 'template-4',
    name: 'portfolio',
    title: 'Creative Portfolio Template',
    files: {
      'README.md': '# Creative Portfolio\n\nStunning portfolio template to showcase your work.\n\n## Features\n- Project galleries\n- About section\n- Contact form\n- Responsive design'
    }
  },
  {
    id: 'template-5',
    name: 'marketing-agency',
    title: 'Marketing Agency Landing',
    files: {
      'README.md': '# Marketing Agency Landing\n\nProfessional landing page for agencies.\n\n## Features\n- Services section\n- Case studies\n- Team profiles\n- Contact forms'
    }
  },
  {
    id: 'template-6',
    name: 'admin-panel',
    title: 'Enterprise Admin Panel',
    files: {
      'README.md': '# Enterprise Admin Panel\n\nRobust admin panel with advanced features.\n\n## Features\n- Role-based access\n- User management\n- Data tables\n- Reports\n- Settings'
    }
  }
]

async function createSampleTemplates() {
  try {
    const templatesDir = join(process.cwd(), 'sample-templates')
    await mkdir(templatesDir, { recursive: true })

    console.log('📦 Creating sample template ZIP files...\n')

    for (const template of templates) {
      const zip = new AdmZip()

      // Add files to ZIP
      for (const [fileName, content] of Object.entries(template.files)) {
        zip.addFile(fileName, Buffer.from(content, 'utf-8'))
      }

      // Save ZIP file
      const zipPath = join(templatesDir, `${template.name}.zip`)
      zip.writeZip(zipPath)

      console.log(`✅ Created: ${template.name}.zip (${template.title})`)
    }

    console.log(`\n✨ Success! Created ${templates.length} sample template ZIP files`)
    console.log(`📁 Location: ${templatesDir}`)
    console.log(`\n📤 To upload these templates, use:`)
    console.log(`   npx tsx scripts/upload-template.ts <template-id> sample-templates/<filename>.zip`)
    console.log(`\nExample:`)
    console.log(`   npx tsx scripts/upload-template.ts template-1 sample-templates/saas-landing.zip`)
    
  } catch (error: any) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

createSampleTemplates()

