import Link from "next/link"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default async function CategoriesPage() {
  const categoriesWithCount = await prisma.category.findMany({
    include: {
      _count: {
        select: { templates: true },
      },
    },
    orderBy: {
      name: "asc",
    },
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Browse by Category</h1>
        <p className="text-muted-foreground">
          Explore our templates organized by use case
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoriesWithCount.map((category) => (
          <Card key={category.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>{category.name}</CardTitle>
              <CardDescription>
                {category._count.templates} template{category._count.templates !== 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={`/templates?category=${category.slug}`}>
                <Button className="w-full">
                  View Templates
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {categoriesWithCount.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No categories available yet.</p>
        </div>
      )}
    </div>
  )
}

