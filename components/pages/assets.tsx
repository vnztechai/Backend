"use client"

import { useDashboard } from "@/contexts/dashboard-context"
import AssetGrid from "@/components/dashboard/asset-grid"
import { Card } from "@/components/ui/card"

export default function AssetsPage() {
  const { assets } = useDashboard()

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assets</h1>
        <p className="text-muted-foreground mt-2">Manage and monitor all your assets</p>
      </div>

      <div className="animate-slide-up">
        <AssetGrid assets={assets} />
      </div>

      <Card className="p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-xl font-semibold mb-4">Asset Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-lg">
            <p className="text-sm text-muted-foreground">Total Assets</p>
            <p className="text-2xl font-bold text-blue-600">{assets.length}</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-lg">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-bold text-green-600">{assets.filter((a) => a.status === "active").length}</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-red-500/10 to-red-500/5 rounded-lg">
            <p className="text-sm text-muted-foreground">Critical</p>
            <p className="text-2xl font-bold text-red-600">{assets.filter((a) => a.status === "critical").length}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
