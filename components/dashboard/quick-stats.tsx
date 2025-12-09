"use client"

import { useEffect, useState } from "react"
import type { Asset, Alert } from "@/contexts/dashboard-context"
import { Card } from "@/components/ui/card"
import { Gauge, Activity, AlertTriangle, TrendingUp } from "lucide-react"

interface QuickStatsProps {
  assets: Asset[]
  alerts: Alert[]
}

function AnimatedCounter({ value, duration = 800, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const initial = display
    const delta = value - initial

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      const current = Math.round(initial + delta * progress)
      setDisplay(current)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <span>{display}{suffix}</span>
}

export default function QuickStats({ assets, alerts }: QuickStatsProps) {
  const avgHealth = assets.length > 0 ? Math.round(assets.reduce((sum, a) => sum + a.healthScore, 0) / assets.length) : 0
  const activeAssets = assets.filter((a) => a.status === "active").length
  const criticalAlerts = alerts.filter((a) => a.severity === "high" && !a.read).length

  const stats = [
    { icon: Activity, label: "Active Assets", value: activeAssets, color: "text-green-600", suffix: "" },
    { icon: Gauge, label: "Avg Health", value: avgHealth, color: "text-blue-600", suffix: "%" },
    { icon: AlertTriangle, label: "Critical Alerts", value: criticalAlerts, color: "text-red-600", suffix: "" },
    { icon: TrendingUp, label: "Total Assets", value: assets.length, color: "text-amber-600", suffix: "" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-6 bg-card hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <p className="text-3xl font-bold mt-2">
                <AnimatedCounter value={Number(stat.value)} suffix={stat.suffix} />
              </p>
            </div>
            <stat.icon className={`w-8 h-8 ${stat.color}`} />
          </div>
        </Card>
      ))}
    </div>
  )
}
