"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { Sidebar, agentNavItems } from "@/components/sidebar"
import { Loader2 } from "lucide-react"

function isAgentGuichet(role: string | undefined): boolean {
  if (!role) return false
  const normalizedRole = role.toUpperCase()
  return normalizedRole === "ROLE_AGENT_GUICHET" || normalizedRole === "AGENT_GUICHET"
}

function AgentLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && (!user || !isAgentGuichet(user.role))) {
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

  if (!user || !isAgentGuichet(user.role)) {
    return null
  }

  return (
      <div className="flex h-screen bg-background">
        <Sidebar items={agentNavItems} />
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
  )
}

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return (
      <AuthProvider>
        <AgentLayoutContent>{children}</AgentLayoutContent>
      </AuthProvider>
  )
}
