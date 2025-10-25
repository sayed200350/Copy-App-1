import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const data = await request.json()

    const template = await prisma.template.create({
      data: {
        title: data.title,
        description: data.description,
        longDescription: data.longDescription || null,
        price: data.price,
        tier: data.tier,
        categoryId: data.categoryId,
        thumbnail: data.thumbnail,
        demoUrl: data.demoUrl || null,
        featured: data.featured || false,
      },
    })

    return NextResponse.json(template, { status: 201 })
  } catch (error) {
    console.error("Create template error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

