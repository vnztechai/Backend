"use client"

import { useState, useEffect } from "react"
import { useDashboard } from "@/contexts/dashboard-context"
import Header from "./header"
import Sidebar from "./sidebar"
import DashboardPage from "@/components/pages/dashboard"
import AssetsPage from "@/components/pages/assets"
import AnalyticsPage from "@/components/pages/analytics"
import ReportsPage from "@/components/pages/reports"

type PageType = "dashboard" | "assets" | "alerts" | "analytics" | "reports" | "settings"

export default function DashboardLayout() {
  const { darkMode, assets } = useDashboard()
  const [currentPage, setCurrentPage] = useState<PageType>("dashboard")

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />
      case "assets":
        return <AssetsPage />
      case "analytics":
        return <AnalyticsPage />
      case "reports":
        return <ReportsPage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-background">{renderPage()}</main>
      </div>
    </div>
  )
}
