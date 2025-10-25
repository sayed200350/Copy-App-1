import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { supabase, TEMPLATES_BUCKET } from "@/lib/supabase"

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const templateId = formData.get("templateId") as string

    if (!file || !templateId) {
      return NextResponse.json(
        { error: "Missing file or templateId" },
        { status: 400 }
      )
    }

    // Check if template exists
    const template = await prisma.template.findUnique({
      where: { id: templateId },
    })

    if (!template) {
      return NextResponse.json(
        { error: "Template not found" },
        { status: 404 }
      )
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())
    const fileName = file.name
    const storagePath = `${templateId}/${fileName}`

    // Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from(TEMPLATES_BUCKET)
      .upload(storagePath, buffer, {
        contentType: 'application/zip',
        upsert: true,
      })

    if (uploadError) {
      console.error("Upload error:", uploadError)
      return NextResponse.json(
        { error: "Failed to upload file" },
        { status: 500 }
      )
    }

    // Update template with file URL
    await prisma.template.update({
      where: { id: templateId },
      data: { fileUrl: storagePath },
    })

    return NextResponse.json({
      success: true,
      message: "Template uploaded successfully",
      filePath: storagePath,
    })
  } catch (error) {
    console.error("Upload template error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

