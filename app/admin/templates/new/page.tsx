import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"
import { TemplateForm } from "@/components/admin/template-form"

export default async function NewTemplatePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user || (session.user as any).role !== "ADMIN") {
    redirect("/")
  }

  const categories = await prisma.category.findMany()

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Create Template</h1>
        <p className="text-muted-foreground">
          Add a new template to your marketplace
        </p>
      </div>

      <TemplateForm categories={categories} />
    </div>
  )
}

