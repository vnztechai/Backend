"use client"

import { LayoutGrid, AlertCircle, BarChart3, FileText, Settings, MapPin, X } from "lucide-react"
import { useDashboard } from "@/contexts/dashboard-context"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

type PageType = "dashboard" | "assets" | "alerts" | "analytics" | "reports" | "settings"

interface SidebarProps {
  currentPage: PageType
  setCurrentPage: (page: PageType) => void
}

export default function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const { sidebarOpen, setSidebarOpen } = useDashboard()

  const menuItems: Array<{ icon: any; label: string; page: PageType }> = [
    { icon: LayoutGrid, label: "Dashboard", page: "dashboard" },
    { icon: MapPin, label: "Assets", page: "assets" },
    { icon: AlertCircle, label: "Alerts", page: "alerts" },
    { icon: BarChart3, label: "Analytics", page: "analytics" },
    { icon: FileText, label: "Reports", page: "reports" },
    { icon: Settings, label: "Settings", page: "settings" },
  ]

  const handleNavigation = (page: PageType) => {
    setCurrentPage(page)
  }

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-sidebar-border">
         <img src="/1.svg" alt="Najaf Logo" className="h-32 w-auto pl-4" />
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.page}
            onClick={() => handleNavigation(item.page)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative group"
          >
            {currentPage === item.page && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 bg-sidebar-accent rounded-lg"
                initial={false}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <item.icon className="w-5 h-5 relative z-10" />
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-sidebar border-r border-sidebar-border flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" />
          <aside className="absolute left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col z-50">
            <div className="md:hidden" style={{ position: "absolute", top: 12, right: 12, zIndex: 9999 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="bg-card/80 hover:bg-card/90"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  )
}
