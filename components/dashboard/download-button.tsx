"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { Download } from "lucide-react"

interface DownloadButtonProps {
  templateId: string
  templateTitle: string
}

export function DownloadButton({ templateId, templateTitle }: DownloadButtonProps) {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleDownload = async () => {
    setIsLoading(true)

    try {
      const response = await fetch(`/api/download/${templateId}`)

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to download")
      }

      // Get the blob from response
      const blob = await response.blob()
      
      // Create download link
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${templateTitle.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      toast({
        title: "Success",
        description: "Template downloaded successfully",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleDownload}
      disabled={isLoading}
      size="sm"
    >
      <Download className="h-4 w-4 mr-2" />
      {isLoading ? "Downloading..." : "Download"}
    </Button>
  )
}

