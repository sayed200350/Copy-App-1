/**
 * Template Upload Utility
 * 
 * Usage: npx tsx scripts/upload-template.ts <template-id> <file-path>
 * Example: npx tsx scripts/upload-template.ts template-1 ./my-template.zip
 */

import { config } from 'dotenv'
import { createClient } from '@supabase/supabase-js'
import { PrismaClient } from '@prisma/client'
import { readFile } from 'fs/promises'
import { basename } from 'path'

// Load environment variables
config()

const prisma = new PrismaClient()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function uploadTemplate(templateId: string, filePath: string) {
  try {
    console.log(`📦 Uploading template for ID: ${templateId}`)
    
    // Check if template exists
    const template = await prisma.template.findUnique({
      where: { id: templateId }
    })

    if (!template) {
      console.error(`❌ Template with ID "${templateId}" not found`)
      process.exit(1)
    }

    // Read the file
    const fileBuffer = await readFile(filePath)
    const fileName = basename(filePath)
    const storagePath = `${templateId}/${fileName}`

    console.log(`📤 Uploading ${fileName} to Supabase Storage...`)

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('templates')
      .upload(storagePath, fileBuffer, {
        contentType: 'application/zip',
        upsert: true
      })

    if (error) {
      console.error('❌ Upload failed:', error.message)
      process.exit(1)
    }

    console.log('✅ File uploaded successfully!')

    // Update template with file URL
    await prisma.template.update({
      where: { id: templateId },
      data: { fileUrl: storagePath }
    })

    console.log('✅ Template database updated with file URL')
    console.log(`\n✨ Success! Template "${template.title}" is now ready for download`)
    console.log(`   File path: ${storagePath}`)
    
  } catch (error: any) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Get command line arguments
const [, , templateId, filePath] = process.argv

if (!templateId || !filePath) {
  console.log(`
📦 Template Upload Utility

Usage:
  npx tsx scripts/upload-template.ts <template-id> <file-path>

Example:
  npx tsx scripts/upload-template.ts template-1 ./saas-landing.zip

Available Template IDs:
  - template-1 (Modern SaaS Landing Page)
  - template-2 (Analytics Dashboard Pro)
  - template-3 (E-commerce Store Template)
  - template-4 (Creative Portfolio Template)
  - template-5 (Marketing Agency Landing)
  - template-6 (Enterprise Admin Panel)
`)
  process.exit(1)
}

uploadTemplate(templateId, filePath)

