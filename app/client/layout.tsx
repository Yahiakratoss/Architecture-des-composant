"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { Sidebar, clientNavItems } from "@/components/sidebar"
import { Loader2 } from "lucide-react"

function isClient(role: string | undefined): boolean {
  if (!role) return false
  const normalizedRole = role.toUpperCase()
  return normalizedRole === "ROLE_CLIENT" || normalizedRole === "CLIENT"
}

function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && (!user || !isClient(user.role))) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
        <div className="flex h-screen items-center justify-center bg-background">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    )
  }

  if (!user || !isClient(user.role)) {
    return null
  }

  return (
      <div className="flex h-screen bg-background">
        <Sidebar items={clientNavItems} />
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
  )
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
      <AuthProvider>
        <ClientLayoutContent>{children}</ClientLayoutContent>
      </AuthProvider>
  )
}
