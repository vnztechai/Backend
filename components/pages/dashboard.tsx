"use client"

import { useState, useEffect } from "react"
import { useDashboard } from "@/contexts/dashboard-context"
import QuickStats from "@/components/dashboard/quick-stats"
import PerformanceChart from "@/components/dashboard/performance-chart"
import IncidentTrendChart from "@/components/dashboard/incident-trend-chart"
import AlertsPanel from "@/components/dashboard/alerts-panel"
import AssetGrid from "@/components/dashboard/asset-grid"
import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts"

interface ChartData {
  time: string
  performance: number
}

interface TrendData {
  date: string
  incidents: number
}

export default function DashboardPage() {
  const { assets, alerts } = useDashboard()
  const [performanceData, setPerformanceData] = useState<ChartData[]>([])
  const [trendData, setTrendData] = useState<TrendData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Generate initial performance data with animation
    const initialData = Array.from({ length: 12 }, (_, i) => ({
      time: `${i * 2}:00`,
      performance: Math.random() * 100,
    }))
    setPerformanceData(initialData)

    // Generate trend data
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    const trend = months.map((month) => ({
      date: month,
      incidents: Math.floor(Math.random() * 50) + 10,
    }))
    setTrendData(trend)

    setIsLoading(false)

    // Animate performance data updates
    const interval = setInterval(() => {
      setPerformanceData((prev) => [
        ...prev.slice(1),
        {
          time: `${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2, "0")}`,
          performance: Math.random() * 100,
        },
      ])
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Quick Stats Section */}
      <div>
        <QuickStats assets={assets} alerts={alerts} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <PerformanceChart data={performanceData} />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <IncidentTrendChart data={trendData} />
        </div>
      </div>

      {/* Asset Status Distribution Pie Chart */}
      <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
        <Card className="bg-card p-6">
          <h3 className="text-lg font-semibold mb-4">Asset Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: "Active", value: Math.max(1, assets.filter((a) => a.status === "active").length), fill: "#10b981" },
                  { name: "Warning", value: Math.max(1, assets.filter((a) => a.status === "warning").length), fill: "#f59e0b" },
                  { name: "Critical", value: Math.max(1, assets.filter((a) => a.status === "critical").length), fill: "#ef4444" },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                isAnimationActive={true}
              >
                <Cell fill="#10b981" />
                <Cell fill="#f59e0b" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
                labelStyle={{ color: "#0e0e10" }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alerts and Assets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <AssetGrid assets={assets} />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <AlertsPanel alerts={alerts} />
        </div>
      </div>
    </div>
  )
}
