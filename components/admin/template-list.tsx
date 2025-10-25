"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/utils"
import { Edit, Trash2, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { useState } from "react"

interface TemplateListProps {
  templates: Array<{
    id: string
    title: string
    description: string
    price: number
    tier: string
    thumbnail: string
    featured: boolean
    category: {
      name: string
    }
    _count: {
      purchases: number
    }
  }>
}

export function TemplateList({ templates }: TemplateListProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return
    }

    setDeletingId(id)

    try {
      const response = await fetch(`/api/admin/templates/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete template")
      }

      toast({
        title: "Success",
        description: "Template deleted successfully",
      })
      router.refresh()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="space-y-4">
      {templates.map((template) => (
        <Card key={template.id}>
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative w-40 h-24 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <Image
                  src={template.thumbnail}
                  alt={template.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">{template.title}</h3>
                      {template.featured && (
                        <Badge variant="default">Featured</Badge>
                      )}
                      <Badge variant="secondary">{template.tier}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {template.category.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{formatPrice(template.price)}</p>
                    <p className="text-xs text-muted-foreground">
                      {template._count.purchases} sales
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {template.description}
                </p>
                <div className="flex gap-2">
                  <Link href={`/admin/templates/${template.id}/edit`}>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(template.id, template.title)}
                    disabled={deletingId === template.id}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    {deletingId === template.id ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {templates.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No templates yet</p>
            <Link href="/admin/templates/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Template
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

