import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { supabase, TEMPLATES_BUCKET } from "@/lib/supabase"

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const templateId = params.id

    // Verify purchase
    const purchase = await prisma.purchase.findFirst({
      where: {
        userId: (session.user as any).id,
        templateId,
      },
      include: {
        template: true,
      },
    })

    if (!purchase) {
      return NextResponse.json(
        { error: "You don't own this template" },
        { status: 403 }
      )
    }

    // Track download
    await prisma.download.create({
      data: {
        userId: (session.user as any).id,
        templateId,
      },
    })

    // Download file from Supabase Storage
    if (purchase.template.fileUrl) {
      try {
        // Extract filename from fileUrl (format: templates/filename.zip)
        const filePath = purchase.template.fileUrl
        
        const { data, error } = await supabase
          .storage
          .from(TEMPLATES_BUCKET)
          .download(filePath)

        if (error) {
          console.error("Supabase storage error:", error)
          return NextResponse.json(
            { error: "Failed to download template file" },
            { status: 500 }
          )
        }

        // Convert blob to buffer
        const buffer = Buffer.from(await data.arrayBuffer())
        
        return new NextResponse(buffer, {
          headers: {
            "Content-Type": "application/zip",
            "Content-Disposition": `attachment; filename="${purchase.template.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.zip"`,
            "Content-Length": buffer.length.toString(),
          },
        })
      } catch (error) {
        console.error("Download processing error:", error)
        return NextResponse.json(
          { error: "Failed to process template file" },
          { status: 500 }
        )
      }
    }

    return NextResponse.json(
      { error: "Template file not available" },
      { status: 404 }
    )
  } catch (error) {
    console.error("Download error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

