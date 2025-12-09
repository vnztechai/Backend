"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import SignInPage from "@/components/pages/signin"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return <SignInPage />
}
