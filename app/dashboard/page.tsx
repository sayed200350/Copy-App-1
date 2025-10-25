import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatPrice } from "@/lib/utils"
import { DownloadButton } from "@/components/dashboard/download-button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/login")
  }

  const purchases = await prisma.purchase.findMany({
    where: {
      userId: (session.user as any).id,
    },
    include: {
      template: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      purchaseDate: "desc",
    },
  })

  const downloadCounts = await prisma.download.groupBy({
    by: ["templateId"],
    where: {
      userId: (session.user as any).id,
    },
    _count: {
      id: true,
    },
  })

  const downloadCountMap = Object.fromEntries(
    downloadCounts.map((d) => [d.templateId, d._count.id])
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your templates and downloads
        </p>
      </div>

      <div className="grid gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>My Purchases</CardTitle>
            <CardDescription>
              {purchases.length} template{purchases.length !== 1 ? "s" : ""} owned
            </CardDescription>
          </CardHeader>
          <CardContent>
            {purchases.length > 0 ? (
              <div className="space-y-4">
                {purchases.map((purchase) => (
                  <div
                    key={purchase.id}
                    className="flex items-center gap-4 p-4 border rounded-lg"
                  >
                    <div className="relative w-32 h-20 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                      <Image
                        src={purchase.template.thumbnail}
                        alt={purchase.template.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold truncate">
                          {purchase.template.title}
                        </h3>
                        <Badge variant="secondary">
                          {purchase.template.tier}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {purchase.template.category.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Purchased: {new Date(purchase.purchaseDate).toLocaleDateString()}
                        {downloadCountMap[purchase.template.id] && (
                          <> • Downloaded {downloadCountMap[purchase.template.id]} times</>
                        )}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <DownloadButton
                        templateId={purchase.template.id}
                        templateTitle={purchase.template.title}
                      />
                      {purchase.template.demoUrl && (
                        <Link href={purchase.template.demoUrl} target="_blank">
                          <Button variant="outline" size="sm">
                            Demo
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  You haven't purchased any templates yet.
                </p>
                <Link href="/templates">
                  <Button>Browse Templates</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

