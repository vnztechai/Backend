"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface PerformanceChartProps {
  data: Array<{ time: string; performance: number }>
}

export default function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <Card className="bg-card p-6">
      <h3 className="text-lg font-semibold mb-4">System Performance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d2c6b8" opacity={0.2} />
          <XAxis dataKey="time" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip
            contentStyle={{ backgroundColor: "#f5f3f0", border: "1px solid #b5a38d", borderRadius: "8px" }}
            labelStyle={{ color: "#0e0e10" }}
          />
          <Line
            type="monotone"
            dataKey="performance"
            stroke="#a1876e"
            dot={false}
            strokeWidth={2}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
