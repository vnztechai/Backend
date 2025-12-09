import type { Asset, Alert } from "@/contexts/dashboard-context"

const assetTypes = ["Vehicle", "Equipment", "Sensor", "Container", "Machinery"]
const locations = ["Warehouse A", "Warehouse B", "Factory Floor", "Loading Dock", "Storage Unit"]
const alertMessages = [
  "Unauthorized access detected on Asset",
  "Performance degradation on Asset",
  "Maintenance required for Asset",
  "Security breach attempt on Asset",
  "Temperature anomaly on Asset",
]

export function generateMockAssets(): Asset[] {
  return Array.from({ length: 8 }, (_, i) => ({
    id: `asset-${i + 1}`,
    name: `Asset ${String.fromCharCode(65 + i)}`,
    type: assetTypes[Math.floor(Math.random() * assetTypes.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    status: ["active", "warning", "critical"][Math.floor(Math.random() * 3)] as any,
    healthScore: Math.random() * 100,
    lastUpdate: new Date().toLocaleTimeString(),
    gps: {
      lat: 40.7128 + (Math.random() - 0.5) * 0.1,
      lng: -74.006 + (Math.random() - 0.5) * 0.1,
    },
  }))
}

export function generateMockAlert(): Alert {
  const assetId = `asset-${Math.floor(Math.random() * 8) + 1}`
  const alertTypes: Array<"unauthorized_access" | "performance" | "security" | "maintenance"> = [
    "unauthorized_access",
    "performance",
    "security",
    "maintenance",
  ]

  return {
    id: `alert-${Date.now()}`,
    assetId,
    type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
    message: `${alertMessages[Math.floor(Math.random() * alertMessages.length)]} ${assetId}`,
    severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as any,
    timestamp: new Date().toLocaleTimeString(),
    read: false,
  }
}
