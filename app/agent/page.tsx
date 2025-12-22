"use client"

import { useEffect, useState } from "react"
import { StatsCard } from "@/components/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { agentApi, type Client, type Compte } from "@/lib/api"
import { Users, CreditCard, Wallet, TrendingUp } from "lucide-react"

export default function AgentDashboard() {
  const [clients, setClients] = useState<Client[]>([])
  const [comptes, setComptes] = useState<Compte[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clientsData, comptesData] = await Promise.all([agentApi.getAllClients(), agentApi.getAllComptes()])
        setClients(clientsData)
        setComptes(comptesData)
      } catch (error) {
        console.error("Erreur de chargement:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalSolde = comptes.reduce((sum, compte) => sum + compte.solde, 0)
  const comptesActifs = comptes.filter((c) => c.statut === "ACTIF").length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tableau de bord Agent</h1>
        <p className="text-muted-foreground">Bienvenue sur votre espace de gestion bancaire</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Clients" value={clients.length} icon={Users} trend={{ value: 12, isPositive: true }} />
        <StatsCard
          title="Total Comptes"
          value={comptes.length}
          icon={CreditCard}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard title="Comptes Actifs" value={comptesActifs} icon={TrendingUp} />
        <StatsCard title="Total Soldes" value={`${totalSolde.toLocaleString("fr-FR")} MAD`} icon={Wallet} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Derniers Clients</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Chargement...</p>
            ) : clients.length === 0 ? (
              <p className="text-muted-foreground">Aucun client enregistré</p>
            ) : (
              <div className="space-y-4">
                {clients.slice(0, 5).map((client) => (
                  <div
                    key={client.id}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {client.prenom} {client.nom}
                      </p>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">ID</p>
                      <p className="font-mono text-sm text-foreground">{client.numeroIdentite}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Derniers Comptes</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Chargement...</p>
            ) : comptes.length === 0 ? (
              <p className="text-muted-foreground">Aucun compte enregistré</p>
            ) : (
              <div className="space-y-4">
                {comptes.slice(0, 5).map((compte) => (
                  <div
                    key={compte.id}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4"
                  >
                    <div>
                      <p className="font-mono text-sm font-medium text-foreground">{compte.rib}</p>
                      <p className="text-sm text-muted-foreground">
                        {compte.clientPrenom} {compte.clientNom}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{compte.solde.toLocaleString("fr-FR")} MAD</p>
                      <span className={`text-xs ${compte.statut === "ACTIF" ? "text-success" : "text-destructive"}`}>
                        {compte.statut}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
