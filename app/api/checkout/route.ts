import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { stripe } from "@/lib/stripe"

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { templateId } = await request.json()

    if (!templateId) {
      return NextResponse.json(
        { error: "Template ID is required" },
        { status: 400 }
      )
    }

    const template = await prisma.template.findUnique({
      where: { id: templateId },
    })

    if (!template) {
      return NextResponse.json(
        { error: "Template not found" },
        { status: 404 }
      )
    }

    // Check if user already purchased
    const existingPurchase = await prisma.purchase.findFirst({
      where: {
        userId: (session.user as any).id,
        templateId: template.id,
      },
    })

    if (existingPurchase) {
      return NextResponse.json(
        { error: "You already own this template" },
        { status: 400 }
      )
    }

    // Create Stripe checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: template.title,
              description: template.description,
              images: [template.thumbnail],
            },
            unit_amount: Math.round(template.price * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      metadata: {
        templateId: template.id,
        userId: (session.user as any).id,
      },
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?purchase=success`,
      cancel_url: `${process.env.NEXTAUTH_URL}/templates/${template.id}?purchase=cancelled`,
    })

    return NextResponse.json({ url: checkoutSession.url })
  } catch (error) {
    console.error("Checkout error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

