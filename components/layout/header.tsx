"use client"

import { Menu, Bell, Sun, Moon, User, X, LogOut } from "lucide-react"
import { useDashboard } from "@/contexts/dashboard-context"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { getAuthClient } from "@/lib/firebase"
import { signOut } from "firebase/auth"

export default function Header() {
  const { sidebarOpen, setSidebarOpen, darkMode, setDarkMode, alerts, markAlertAsRead, clearAlerts } = useDashboard()
  const [alertsOpen, setAlertsOpen] = useState(false)
  const unreadCount = alerts.filter((a) => !a.read).length
  const router = useRouter()

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-red-600 bg-red-50 dark:bg-red-950"
      case "medium":
        return "border-l-yellow-600 bg-yellow-50 dark:bg-yellow-950"
      default:
        return "border-l-blue-600 bg-blue-50 dark:bg-blue-950"
    }
  }

  return (
    <header className="bg-card border-b border-border h-16 flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold text-primary">VNZTech</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setAlertsOpen(!alertsOpen)}
            className="relative hover:bg-muted"
          >
            <Bell className="w-5 h-5" />
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-0 right-0 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>

          <AnimatePresence>
            {alertsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-96 bg-card border border-border rounded-lg shadow-xl p-0 z-50"
              >
                <div className="flex justify-between items-center p-4 border-b border-border">
                  <h3 className="font-semibold">Alerts & Notifications</h3>
                  <Button variant="ghost" size="icon" onClick={() => setAlertsOpen(false)} className="h-6 w-6">
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {alerts.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground">
                      <p className="text-sm">No alerts</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {alerts.slice(0, 8).map((alert, idx) => (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className={`p-3 cursor-pointer hover:bg-muted transition-colors border-l-4 ${getSeverityColor(alert.severity)}`}
                          onClick={() => markAlertAsRead(alert.id)}
                        >
                          <p className="font-medium text-sm">{alert.message}</p>
                          <p className="text-xs opacity-75">{alert.timestamp}</p>
                          {!alert.read && <div className="mt-1 text-xs font-semibold text-primary">Mark as read</div>}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {alerts.length > 0 && (
                  <div className="border-t border-border p-3 flex justify-between">
                    <span className="text-xs text-muted-foreground">{alerts.length} total alerts</span>
                    <Button variant="outline" size="sm" onClick={() => clearAlerts()} className="text-xs">
                      Clear All
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="hover:bg-muted">
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-muted"
          onClick={async () => {
            try {
              const auth = getAuthClient()
              if (!auth) throw new Error("Auth not available")
              await signOut(auth)
              router.push("/signin")
            } catch (err) {
              // swallow errors here; caller UI can add toast later
              console.error("Sign out failed", err)
            }
          }}
          aria-label="Sign out"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </header>
  )
}
