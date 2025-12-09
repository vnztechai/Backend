"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface IncidentTrendChartProps {
  data: Array<{ date: string; incidents: number }>
}

export default function IncidentTrendChart({ data }: IncidentTrendChartProps) {
  return (
    <Card className="bg-card p-6">
      <h3 className="text-lg font-semibold mb-4">Incident Trends</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d2c6b8" opacity={0.2} />
          <XAxis dataKey="date" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip
            contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
            labelStyle={{ color: "#0e0e10" }}
          />
          <Bar dataKey="incidents" fill="#b5a38d" radius={[8, 8, 0, 0]} isAnimationActive={true} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
