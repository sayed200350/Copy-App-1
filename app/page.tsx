import Link from "next/link"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/db"
import { TemplateCard } from "@/components/marketplace/template-card"
import { ArrowRight, Zap, Shield, Download } from "lucide-react"

export default async function HomePage() {
  const featuredTemplates = await prisma.template.findMany({
    where: { featured: true },
    take: 6,
    include: { category: true },
  })

  const allTemplates = await prisma.template.findMany({
    take: 6,
    include: { category: true },
    orderBy: { createdAt: "desc" },
  })

  const templates = featuredTemplates.length > 0 ? featuredTemplates : allTemplates

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Premium Templates for
            <span className="text-primary"> Modern Developers</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Production-ready templates compatible with Bolt.new and Cursor. 
            Build faster with our curated collection of SaaS, dashboard, and landing page templates.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/templates">
              <Button size="lg">
                Browse Templates
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Download</h3>
              <p className="text-muted-foreground">
                Get instant access to your templates. Download and start building immediately.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Production Ready</h3>
              <p className="text-muted-foreground">
                All templates are thoroughly tested and optimized for production use.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <Download className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Regular Updates</h3>
              <p className="text-muted-foreground">
                Free lifetime updates with new features and improvements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Templates</h2>
            <p className="text-muted-foreground">
              Hand-picked templates to kickstart your next project
            </p>
          </div>
          {templates.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No templates available yet. Check back soon!
              </p>
            </div>
          )}
          <div className="text-center mt-12">
            <Link href="/templates">
              <Button variant="outline" size="lg">
                View All Templates
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t mt-auto">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 DesignFast. All rights reserved.</p>
          <div className="flex gap-4 justify-center mt-4">
            <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

