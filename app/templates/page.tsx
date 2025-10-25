import { prisma } from "@/lib/db"
import { TemplateCard } from "@/components/marketplace/template-card"
import { TemplateFilters } from "@/components/marketplace/template-filters"

export default async function TemplatesPage({
  searchParams,
}: {
  searchParams: { category?: string; tier?: string; search?: string }
}) {
  const { category, tier, search } = searchParams

  const templates = await prisma.template.findMany({
    where: {
      ...(category && { category: { slug: category } }),
      ...(tier && { tier: tier as any }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  })

  const categories = await prisma.category.findMany()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Browse Templates</h1>
        <p className="text-muted-foreground">
          Discover our collection of production-ready templates
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64">
          <TemplateFilters categories={categories} />
        </aside>

        <main className="flex-1">
          {templates.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No templates found. Try adjusting your filters.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

