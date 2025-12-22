"use client"

import { useEffect, useState } from "react"
import { StatsCard } from "@/components/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { clientApi, type Client, type Compte, type Operation } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import { CreditCard, Wallet, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react"

export default function ClientDashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<Client | null>(null)
  const [comptes, setComptes] = useState<Compte[]>([])
  const [operations, setOperations] = useState<Operation[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileData, comptesData] = await Promise.all([clientApi.getProfile(), clientApi.getComptes()])
        setProfile(profileData)
        setComptes(comptesData)

        if (comptesData.length > 0) {
          const opsData = await clientApi.getOperations(comptesData[0].id)
          setOperations(opsData)
        }
      } catch (error) {
        console.error("Erreur de chargement:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalSolde = comptes.reduce((sum, compte) => sum + compte.solde, 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bonjour, {profile?.prenom || user?.username}</h1>
        <p className="text-muted-foreground">Bienvenue sur votre espace client</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Solde Total"
          value={`${totalSolde.toLocaleString("fr-FR")} MAD`}
          icon={Wallet}
          description="Tous comptes confondus"
        />
        <StatsCard title="Nombre de Comptes" value={comptes.length} icon={CreditCard} />
        <StatsCard
          title="Dernières Opérations"
          value={operations.length}
          icon={Clock}
          description="10 dernières opérations"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Mes Comptes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Chargement...</p>
            ) : comptes.length === 0 ? (
              <p className="text-muted-foreground">Aucun compte</p>
            ) : (
              <div className="space-y-4">
                {comptes.map((compte) => (
                  <div
                    key={compte.id}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4"
                  >
                    <div>
                      <p className="font-mono text-sm text-muted-foreground">{compte.rib}</p>
                      <p className="text-xs text-muted-foreground">{compte.typeCompte}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{compte.solde.toLocaleString("fr-FR")} MAD</p>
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

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Dernières Opérations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Chargement...</p>
            ) : operations.length === 0 ? (
              <p className="text-muted-foreground">Aucune opération</p>
            ) : (
              <div className="space-y-3">
                {operations.slice(0, 5).map((op) => (
                  <div
                    key={op.id}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${op.typeOperation === "VIREMENT"
                            ? "bg-primary/20"
                            : op.typeOperation === "DEPOT"
                              ? "bg-success/20"
                              : "bg-destructive/20"
                          }`}
                      >
                        {op.typeOperation === "VIREMENT" ? (
                          <ArrowUpRight className="h-4 w-4 text-primary" />
                        ) : op.typeOperation === "DEPOT" ? (
                          <ArrowDownLeft className="h-4 w-4 text-success" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{op.typeOperation}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(op.dateOperation).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                    <p className={`font-bold ${op.montant >= 0 ? "text-success" : "text-foreground"}`}>
                      {op.montant >= 0 ? "+" : ""}
                      {op.montant.toLocaleString("fr-FR")} MAD
                    </p>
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
