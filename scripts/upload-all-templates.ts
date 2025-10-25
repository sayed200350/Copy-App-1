/**
 * Batch Upload All Sample Templates
 * Uses only Supabase client (no database dependency)
 */

import { config } from 'dotenv'
import { createClient } from '@supabase/supabase-js'
import { readFile } from 'fs/promises'

// Load environment variables
config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseKey)

const templates = [
  { id: 'template-1', file: 'saas-landing.zip' },
  { id: 'template-2', file: 'analytics-dashboard.zip' },
  { id: 'template-3', file: 'ecommerce-store.zip' },
  { id: 'template-4', file: 'portfolio.zip' },
  { id: 'template-5', file: 'marketing-agency.zip' },
  { id: 'template-6', file: 'admin-panel.zip' },
]

async function uploadAllTemplates() {
  console.log('📦 Uploading all sample templates to Supabase Storage...\n')

  for (const template of templates) {
    try {
      const filePath = `sample-templates/${template.file}`
      const storagePath = `${template.id}/${template.file}`

      // Read file
      const fileBuffer = await readFile(filePath)

      // Upload to Supabase
      const { error } = await supabase.storage
        .from('templates')
        .upload(storagePath, fileBuffer, {
          contentType: 'application/zip',
          upsert: true,
        })

      if (error) {
        console.log(`❌ ${template.id}: ${error.message}`)
      } else {
        console.log(`✅ ${template.id}: Uploaded successfully`)
      }
    } catch (error: any) {
      console.log(`❌ ${template.id}: ${error.message}`)
    }
  }

  console.log(`\n✨ Upload complete!`)
  console.log(`\n📝 Next step: Update database with file URLs`)
  console.log(`   Run the SQL command below in your Supabase SQL Editor:\n`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-1/saas-landing.zip' WHERE id = 'template-1';`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-2/analytics-dashboard.zip' WHERE id = 'template-2';`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-3/ecommerce-store.zip' WHERE id = 'template-3';`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-4/portfolio.zip' WHERE id = 'template-4';`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-5/marketing-agency.zip' WHERE id = 'template-5';`)
  console.log(`UPDATE "Template" SET "fileUrl" = 'template-6/admin-panel.zip' WHERE id = 'template-6';`)
}

uploadAllTemplates()

