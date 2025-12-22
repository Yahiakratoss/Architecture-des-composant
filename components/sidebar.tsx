"use client"

import type React from "react"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { BankLogo } from "@/components/bank-logo"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, CreditCard, ArrowLeftRight, LogOut, Key } from "lucide-react"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

interface SidebarProps {
  items: NavItem[]
}

export function Sidebar({ items }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="p-6">
        <BankLogo />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="mb-4 rounded-lg bg-secondary/50 p-3">
          <p className="text-xs text-muted-foreground">Connecté en tant que</p>
          <p className="font-medium text-foreground">{user?.username}</p>
          <p className="text-xs text-primary">{user?.role?.replace("ROLE_", "")}</p>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Déconnexion
        </Button>
      </div>
    </div>
  )
}

export const agentNavItems: NavItem[] = [
  { title: "Tableau de bord", href: "/agent", icon: LayoutDashboard },
  { title: "Clients", href: "/agent/clients", icon: Users },
  { title: "Comptes", href: "/agent/comptes", icon: CreditCard },
  { title: "Mot de passe", href: "/agent/password", icon: Key },
]

export const clientNavItems: NavItem[] = [
  { title: "Tableau de bord", href: "/client", icon: LayoutDashboard },
  { title: "Mes comptes", href: "/client/comptes", icon: CreditCard },
  { title: "Virements", href: "/client/virements", icon: ArrowLeftRight },
  { title: "Mot de passe", href: "/client/password", icon: Key },
]
