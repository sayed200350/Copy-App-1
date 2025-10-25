import { notFound } from "next/navigation"
import Image from "next/image"
import { prisma } from "@/lib/db"
import { formatPrice } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { CheckoutButton } from "@/components/marketplace/checkout-button"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Card, CardContent } from "@/components/ui/card"
import { Check, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function TemplateDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await getServerSession(authOptions)
  
  const template = await prisma.template.findUnique({
    where: { id: params.id },
    include: { category: true },
  })

  if (!template) {
    notFound()
  }

  let hasPurchased = false
  if (session?.user) {
    const purchase = await prisma.purchase.findFirst({
      where: {
        userId: (session.user as any).id,
        templateId: template.id,
      },
    })
    hasPurchased = !!purchase
  }

  const features = [
    "Lifetime access",
    "Free updates",
    "Production-ready code",
    "Detailed documentation",
    "Responsive design",
    "Modern tech stack",
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
            <Image
              src={template.thumbnail}
              alt={template.title}
              fill
              className="object-cover"
            />
          </div>
          {template.demoUrl && (
            <Link href={template.demoUrl} target="_blank">
              <Button variant="outline" className="w-full">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Live Demo
              </Button>
            </Link>
          )}
        </div>

        <div>
          <div className="mb-4">
            <Badge className="mb-2">{template.category.name}</Badge>
            <Badge variant={template.tier === "PRO" ? "default" : "secondary"} className="ml-2">
              {template.tier}
            </Badge>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">{template.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">
            {template.description}
          </p>

          <div className="mb-6">
            <span className="text-4xl font-bold">{formatPrice(template.price)}</span>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4">What's included:</h3>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {hasPurchased ? (
            <Link href="/dashboard">
              <Button className="w-full" size="lg">
                View in Dashboard
              </Button>
            </Link>
          ) : (
            <CheckoutButton templateId={template.id} userId={session?.user ? (session.user as any).id : null} />
          )}
        </div>
      </div>

      {template.longDescription && (
        <div className="prose max-w-none">
          <h2 className="text-2xl font-bold mb-4">About this template</h2>
          <p className="text-muted-foreground whitespace-pre-wrap">
            {template.longDescription}
          </p>
        </div>
      )}
    </div>
  )
}

