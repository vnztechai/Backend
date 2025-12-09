"use client"

import { Badge } from "@/components/ui/badge"

import type { Alert } from "@/contexts/dashboard-context"
import { Card } from "@/components/ui/card"
import { AlertCircle, Shield, Wrench, Zap, CheckCircle } from "lucide-react"

interface AlertsPanelProps {
  alerts: Alert[]
}

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "security":
        return <Shield className="w-4 h-4" />
      case "maintenance":
        return <Wrench className="w-4 h-4" />
      case "performance":
        return <Zap className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-4 border-l-red-500 bg-red-50 dark:bg-red-950"
      case "medium":
        return "border-l-4 border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950"
      default:
        return "border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950"
    }
  }

  const recentAlerts = alerts.slice(0, 6)
  const unreadCount = alerts.filter((a) => !a.read).length

  return (
    <Card className="bg-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Alerts</h3>
        {unreadCount > 0 && <Badge className="bg-destructive text-destructive-foreground">{unreadCount} Unread</Badge>}
      </div>
      <div className="space-y-2">
        {recentAlerts.length === 0 ? (
          <div className="text-center py-6">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-muted-foreground text-sm">All systems normal</p>
          </div>
        ) : (
          recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg ${getSeverityColor(alert.severity)} space-y-1 hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start gap-2">
                <div className="mt-0.5 flex-shrink-0">{getAlertIcon(alert.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{alert.message}</p>
                  <p className="text-xs opacity-75">{alert.timestamp}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
