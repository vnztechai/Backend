"use client"

import type { Asset } from "@/contexts/dashboard-context"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, MapPin, Zap, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

interface AssetGridProps {
  assets: Asset[]
}

export default function AssetGrid({ assets }: AssetGridProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100"
    }
  }

  const getHealthTrendIcon = (health: number) => {
    if (health > 80) return <TrendingUp className="w-4 h-4 text-green-600" />
    if (health < 40) return <AlertCircle className="w-4 h-4 text-red-600" />
    return <Zap className="w-4 h-4 text-yellow-600" />
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  }

  if (assets.length === 0) {
    return (
      <Card className="p-8 text-center bg-card">
        <p className="text-muted-foreground">No assets available</p>
      </Card>
    )
  }

  return (
    <Card className="bg-card p-6">
      <h3 className="text-xl font-semibold mb-4">Asset Monitoring</h3>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {assets.map((asset) => (
          <motion.div
            key={asset.id}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="border border-border rounded-lg p-4 hover:shadow-md hover:border-primary/50 transition-all hover:bg-muted/50 cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-base">{asset.name}</h4>
                <p className="text-sm text-muted-foreground">{asset.type}</p>
              </div>
              <Badge className={getStatusColor(asset.status)}>{asset.status.toUpperCase()}</Badge>
            </div>

            <div className="space-y-3 mb-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{asset.location}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Health Score</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{Math.round(asset.healthScore)}%</span>
                  {getHealthTrendIcon(asset.healthScore)}
                </div>
              </div>
              <motion.div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${asset.healthScore}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                />
              </motion.div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Updated: {asset.lastUpdate}</p>
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">ID: {asset.id}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  )
}
