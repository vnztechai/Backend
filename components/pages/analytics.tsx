"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

interface AnalyticsData {
  name: string
  uptime: number
  downtime: number
  efficiency: number
}

function AnimatedCounter({ value, duration = 800, suffix = "", decimals = 1 }: { value: number; duration?: number; suffix?: string; decimals?: number }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const initial = display
    const delta = value - initial

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      const current = initial + delta * progress
      setDisplay(current)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <span>{display.toFixed(decimals)}{suffix}</span>
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([])

  useEffect(() => {
    const data = [
      { name: "Week 1", uptime: 95, downtime: 5, efficiency: 92 },
      { name: "Week 2", uptime: 93, downtime: 7, efficiency: 89 },
      { name: "Week 3", uptime: 97, downtime: 3, efficiency: 95 },
      { name: "Week 4", uptime: 91, downtime: 9, efficiency: 87 },
      { name: "Week 5", uptime: 98, downtime: 2, efficiency: 96 },
    ]
    setAnalyticsData(data)
  }, [])

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-2">System performance and efficiency metrics</p>
      </div>

      <Card className="p-6 animate-slide-up">
        <h2 className="text-xl font-semibold mb-4">System Metrics</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d2c6b8" opacity={0.2} />
            <XAxis dataKey="name" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
              labelStyle={{ color: "#0e0e10" }}
            />
            <Legend />
            <Bar dataKey="uptime" fill="#10b981" radius={[8, 8, 0, 0]} isAnimationActive={true} />
            <Bar dataKey="downtime" fill="#ef4444" radius={[8, 8, 0, 0]} isAnimationActive={true} />
            <Bar dataKey="efficiency" fill="#3b82f6" radius={[8, 8, 0, 0]} isAnimationActive={true} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Avg Uptime</h3>
          <p className="text-3xl font-bold mt-2 text-green-600">
            <AnimatedCounter value={94.8} suffix="%" decimals={1} />
          </p>
          <p className="text-xs text-muted-foreground mt-2">+2.3% from last month</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Avg Downtime</h3>
          <p className="text-3xl font-bold mt-2 text-red-600">
            <AnimatedCounter value={5.2} suffix="%" decimals={1} />
          </p>
          <p className="text-xs text-muted-foreground mt-2">-2.3% from last month</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Avg Efficiency</h3>
          <p className="text-3xl font-bold mt-2 text-blue-600">
            <AnimatedCounter value={92.0} suffix="%" decimals={1} />
          </p>
          <p className="text-xs text-muted-foreground mt-2">+1.5% from last month</p>
        </Card>
      </div>

      {/* Uptime vs Downtime Pie Chart */}
      <Card className="p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-xl font-semibold mb-4">System Uptime Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={[
                { name: "Uptime", value: 94.8, fill: "#10b981" },
                { name: "Downtime", value: 5.2, fill: "#ef4444" },
              ]}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              isAnimationActive={true}
            >
              <Cell fill="#10b981" />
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
  )
}
