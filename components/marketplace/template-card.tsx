import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface TemplateCardProps {
  template: {
    id: string
    title: string
    description: string
    price: number
    tier: string
    thumbnail: string
    category: {
      name: string
    }
  }
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="relative aspect-video bg-gray-100">
          <Image
            src={template.thumbnail}
            alt={template.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 right-2">
            <Badge variant={template.tier === "PRO" ? "default" : "secondary"}>
              {template.tier}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground mb-2">
          {template.category.name}
        </div>
        <h3 className="font-semibold text-lg mb-2">{template.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {template.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="text-2xl font-bold">{formatPrice(template.price)}</span>
        <Link href={`/templates/${template.id}`}>
          <Button>View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

