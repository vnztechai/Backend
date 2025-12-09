"use client"

import { useState, useEffect } from "react"
import { DashboardProvider } from "@/contexts/dashboard-context"
import DashboardLayout from "@/components/layout/dashboard-layout"

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <DashboardProvider>
      <DashboardLayout />
    </DashboardProvider>
  )
}
