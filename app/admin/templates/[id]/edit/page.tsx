import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { TemplateForm } from "@/components/admin/template-form"

export default async function EditTemplatePage({
  params,
}: {
  params: { id: string }
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user || (session.user as any).role !== "ADMIN") {
    redirect("/")
  }

  const template = await prisma.template.findUnique({
    where: { id: params.id },
  })

  if (!template) {
    notFound()
  }

  const categories = await prisma.category.findMany()

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Edit Template</h1>
        <p className="text-muted-foreground">
          Update template details
        </p>
      </div>

      <TemplateForm categories={categories} initialData={template} />
    </div>
  )
}

