"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export interface Asset {
  id: string
  name: string
  type: string
  location: string
  status: "active" | "inactive" | "warning" | "critical"
  healthScore: number
  lastUpdate: string
  gps?: { lat: number; lng: number }
}

export interface Alert {
  id: string
  assetId: string
  type: "unauthorized_access" | "performance" | "security" | "maintenance"
  message: string
  severity: "low" | "medium" | "high"
  timestamp: string
  read: boolean
}

interface DashboardContextType {
  assets: Asset[]
  alerts: Alert[]
  sidebarOpen: boolean
  darkMode: boolean
  setSidebarOpen: (open: boolean) => void
  setDarkMode: (dark: boolean) => void
  addAlert: (alert: Alert) => void
  markAlertAsRead: (alertId: string) => void
  clearAlerts: () => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = useState<Asset[]>([])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const addAlert = useCallback((alert: Alert) => {
    setAlerts((prev) => [alert, ...prev])
  }, [])

  const markAlertAsRead = useCallback((alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, read: true } : alert)))
  }, [])

  const clearAlerts = useCallback(() => {
    setAlerts([])
  }, [])

  const value: DashboardContextType = {
    assets,
    alerts,
    sidebarOpen,
    darkMode,
    setSidebarOpen,
    setDarkMode,
    addAlert,
    markAlertAsRead,
    clearAlerts,
  }

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error("useDashboard must be used within DashboardProvider")
  }
  return context
}
