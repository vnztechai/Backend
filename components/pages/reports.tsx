"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface ReportData {
  date: string
  revenue: number
  incidents: number
  resolved: number
}

export default function ReportsPage() {
  const [reportData, setReportData] = useState<ReportData[]>([])

  useEffect(() => {
    const data = [
      { date: "01/01", revenue: 4000, incidents: 24, resolved: 22 },
      { date: "01/02", revenue: 3000, incidents: 21, resolved: 19 },
      { date: "01/03", revenue: 2000, incidents: 18, resolved: 18 },
      { date: "01/04", revenue: 2780, incidents: 15, resolved: 14 },
      { date: "01/05", revenue: 1890, incidents: 20, resolved: 19 },
      { date: "01/06", revenue: 2390, incidents: 16, resolved: 16 },
      { date: "01/07", revenue: 3490, incidents: 12, resolved: 12 },
    ]
    setReportData(data)
  }, [])

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground mt-2">Performance reports and incident tracking</p>
      </div>

      <Card className="p-6 animate-slide-up">
        <h2 className="text-xl font-semibold mb-4">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={reportData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#d2c6b8" opacity={0.2} />
            <XAxis dataKey="date" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
              labelStyle={{ color: "#0e0e10" }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-xl font-semibold mb-4">Incidents vs Resolved</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d2c6b8" opacity={0.2} />
            <XAxis dataKey="date" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
              labelStyle={{ color: "#0e0e10" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#ef4444"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#10b981"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Total Revenue</h3>
          <p className="text-3xl font-bold mt-2">$19,150</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Total Incidents</h3>
          <p className="text-3xl font-bold mt-2 text-red-600">126</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Resolved</h3>
          <p className="text-3xl font-bold mt-2 text-green-600">120</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground">Resolution Rate</h3>
          <p className="text-3xl font-bold mt-2">95.2%</p>
        </Card>
      </div>
    </div>
  )
}
