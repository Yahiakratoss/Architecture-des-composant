"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BankLogo } from "@/components/bank-logo"
import { useAuth } from "@/lib/auth-context"
import { authApi } from "@/lib/api"
import { toast } from "sonner"
import { Loader2, Lock, User } from "lucide-react"

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await authApi.login(username, password)
      console.log("Login response:", response)
      console.log("Role from response:", response.role)
      login(response)
      toast.success("Connexion réussie")

      const role = response.role ? response.role.toUpperCase() : "UNKNOWN"
      console.log("Normalized role:", role)

      if (role === "ROLE_AGENT_GUICHET" || role === "AGENT_GUICHET" || role === "AGENT") {
        console.log("Redirecting to /agent")
        router.push("/agent")
      } else if (role === "ROLE_CLIENT" || role === "CLIENT") {
        console.log("Redirecting to /client")
        router.push("/client")
      } else {
        console.log("Default redirect to /agent")
        // Default fallback to agent dashboard
        router.push("/agent")
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur de connexion")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <Card className="relative w-full max-w-md border-border/50 bg-card/80 backdrop-blur-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <BankLogo />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">Connexion</CardTitle>
            <CardDescription>Accédez à votre espace bancaire sécurisé</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Nom d{"'"}utilisateur</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Entrez votre identifiant"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                "Se connecter"
              )}
            </Button>
          </form>

          <div className="mt-6 rounded-lg border border-border/50 bg-secondary/30 p-4">
            <p className="mb-2 text-sm font-medium text-foreground">Comptes de démonstration:</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>
                <span className="font-medium">Agent Guichet:</span> agent / agent123
              </p>
              <p>
                <span className="font-medium">Client:</span> (créé par un agent)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
