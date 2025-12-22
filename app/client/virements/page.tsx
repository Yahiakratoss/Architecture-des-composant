"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { clientApi, type Compte } from "@/lib/api"
import { toast } from "sonner"
import { Loader2, ArrowLeftRight, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function VirementsPage() {
  const [comptes, setComptes] = useState<Compte[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    ribSource: "",
    ribDestination: "",
    montant: "",
    description: "",
  })

  const [errors, setErrors] = useState<string[]>([])

  useEffect(() => {
    const fetchComptes = async () => {
      try {
        const data = await clientApi.getComptes()
        setComptes(data.filter((c) => c.statut === "ACTIF"))
      } catch (error) {
        toast.error("Erreur de chargement des comptes")
      } finally {
        setIsLoading(false)
      }
    }
    fetchComptes()
  }, [])

  const validateForm = (): boolean => {
    const newErrors: string[] = []

    if (!formData.ribSource) {
      newErrors.push("Veuillez sélectionner un compte source")
    }

    if (!formData.ribDestination) {
      newErrors.push("Veuillez entrer le RIB de destination")
    } else if (!/^\d{24}$/.test(formData.ribDestination)) {
      newErrors.push("Le RIB de destination doit contenir 24 chiffres")
    }

    if (formData.ribSource === formData.ribDestination) {
      newErrors.push("Le compte source et destination doivent être différents")
    }

    const montant = Number.parseFloat(formData.montant)
    if (!formData.montant || isNaN(montant) || montant <= 0) {
      newErrors.push("Le montant doit être supérieur à 0")
    }

    const compteSource = comptes.find((c) => c.rib === formData.ribSource)
    if (compteSource && montant > compteSource.solde) {
      newErrors.push("Solde insuffisant pour effectuer ce virement")
    }

    setErrors(newErrors)
    return newErrors.length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      await clientApi.effectuerVirement({
        ribSource: formData.ribSource,
        ribDestination: formData.ribDestination,
        montant: Number.parseFloat(formData.montant),
        description: formData.description,
      })

      toast.success("Virement effectué avec succès")
      setFormData({
        ribSource: "",
        ribDestination: "",
        montant: "",
        description: "",
      })
      setErrors([])

      // Refresh comptes
      const data = await clientApi.getComptes()
      setComptes(data.filter((c) => c.statut === "ACTIF"))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur lors du virement")
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedCompte = comptes.find((c) => c.rib === formData.ribSource)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Virements</h1>
        <p className="text-muted-foreground">Effectuez des virements vers d{"'"}autres comptes</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowLeftRight className="h-5 w-5 text-primary" />
              Nouveau Virement
            </CardTitle>
            <CardDescription>Transférez de l{"'"}argent vers un autre compte bancaire</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : comptes.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>Vous n{"'"}avez pas de compte actif pour effectuer un virement</AlertDescription>
              </Alert>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errors.length > 0 && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <ul className="list-disc pl-4">
                        {errors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="ribSource">Compte source</Label>
                  <Select
                    value={formData.ribSource}
                    onValueChange={(value) => setFormData({ ...formData, ribSource: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un compte" />
                    </SelectTrigger>
                    <SelectContent>
                      {comptes.map((compte) => (
                        <SelectItem key={compte.id} value={compte.rib}>
                          {compte.rib} - {compte.solde.toLocaleString("fr-FR")} MAD
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedCompte && (
                    <p className="text-sm text-muted-foreground">
                      Solde disponible:{" "}
                      <span className="font-bold text-primary">{selectedCompte.solde.toLocaleString("fr-FR")} MAD</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ribDestination">RIB de destination</Label>
                  <Input
                    id="ribDestination"
                    value={formData.ribDestination}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        ribDestination: e.target.value,
                      })
                    }
                    placeholder="Entrez le RIB (24 chiffres)"
                    maxLength={24}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="montant">Montant (MAD)</Label>
                  <Input
                    id="montant"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={formData.montant}
                    onChange={(e) => setFormData({ ...formData, montant: e.target.value })}
                    placeholder="0.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (optionnel)</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Motif du virement..."
                    rows={3}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Virement en cours...
                    </>
                  ) : (
                    <>
                      <ArrowLeftRight className="mr-2 h-4 w-4" />
                      Effectuer le virement
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Mes Comptes</CardTitle>
            <CardDescription>Comptes disponibles pour les virements</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : comptes.length === 0 ? (
              <p className="text-muted-foreground">Aucun compte actif</p>
            ) : (
              <div className="space-y-4">
                {comptes.map((compte) => (
                  <div
                    key={compte.id}
                    className={`rounded-lg border p-4 transition-colors ${
                      formData.ribSource === compte.rib
                        ? "border-primary bg-primary/10"
                        : "border-border/50 bg-secondary/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-sm text-muted-foreground">{compte.rib}</p>
                        <p className="text-xs text-muted-foreground">{compte.typeCompte}</p>
                      </div>
                      <p className="text-xl font-bold text-primary">{compte.solde.toLocaleString("fr-FR")} MAD</p>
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
