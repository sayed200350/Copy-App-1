"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TemplateFiltersProps {
  categories: Array<{ id: string; name: string; slug: string }>
}

export function TemplateFilters({ categories }: TemplateFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/templates?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/templates")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="search" className="mb-2 block">
            Search
          </Label>
          <Input
            id="search"
            type="text"
            placeholder="Search templates..."
            defaultValue={searchParams.get("search") || ""}
            onChange={(e) => updateFilters("search", e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2 block">Category</Label>
          <div className="space-y-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  searchParams.get("category") === category.slug
                    ? "default"
                    : "outline"
                }
                className="w-full justify-start"
                onClick={() =>
                  updateFilters(
                    "category",
                    searchParams.get("category") === category.slug
                      ? ""
                      : category.slug
                  )
                }
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-2 block">Tier</Label>
          <div className="space-y-2">
            <Button
              variant={
                searchParams.get("tier") === "BASIC" ? "default" : "outline"
              }
              className="w-full justify-start"
              onClick={() =>
                updateFilters(
                  "tier",
                  searchParams.get("tier") === "BASIC" ? "" : "BASIC"
                )
              }
            >
              Basic
            </Button>
            <Button
              variant={
                searchParams.get("tier") === "PRO" ? "default" : "outline"
              }
              className="w-full justify-start"
              onClick={() =>
                updateFilters(
                  "tier",
                  searchParams.get("tier") === "PRO" ? "" : "PRO"
                )
              }
            >
              Pro
            </Button>
          </div>
        </div>

        <Button variant="ghost" className="w-full" onClick={clearFilters}>
          Clear Filters
        </Button>
      </CardContent>
    </Card>
  )
}

