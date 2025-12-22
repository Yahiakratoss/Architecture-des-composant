"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { agentApi, type Client, type Compte } from "@/lib/api"
import { toast } from "sonner"
import { Loader2, Plus, Search, CreditCard } from "lucide-react"

export default function ComptesPage() {
  const [comptes, setComptes] = useState<Compte[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  const [formData, setFormData] = useState({
    rib: "",
    clientId: "",
    typeCompte: "COURANT",
    solde: "0",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [comptesData, clientsData] = await Promise.all([agentApi.getAllComptes(), agentApi.getAllClients()])
      setComptes(comptesData)
      setClients(clientsData)
    } catch (error) {
      toast.error("Erreur de chargement des données")
    } finally {
      setIsLoading(false)
    }
  }

  const generateRib = () => {
    const rib = Array.from({ length: 24 }, () => Math.floor(Math.random() * 10)).join("")
    setFormData({ ...formData, rib })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await agentApi.createCompte({
        rib: formData.rib,
        clientId: Number.parseInt(formData.clientId),
        typeCompte: formData.typeCompte,
        solde: Number.parseFloat(formData.solde),
      })
      toast.success("Compte créé avec succès")
      setIsOpen(false)
      setFormData({
        rib: "",
        clientId: "",
        typeCompte: "COURANT",
        solde: "0",
      })
      fetchData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur de création")
    } finally {
      setIsSubmitting(false)
    }
  }

  const filteredComptes = comptes.filter(
    (compte) =>
      compte.rib.includes(search) ||
      compte.clientNom.toLowerCase().includes(search.toLowerCase()) ||
      compte.clientPrenom.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des Comptes</h1>
          <p className="text-muted-foreground">Créer et gérer les comptes bancaires</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouveau Compte
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Créer un nouveau compte</DialogTitle>
              <DialogDescription>Associez un compte bancaire à un client existant</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="client">Client</Label>
                <Select
                  value={formData.clientId}
                  onValueChange={(value) => setFormData({ ...formData, clientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id.toString()}>
                        {client.prenom} {client.nom} - {client.numeroIdentite}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rib">RIB (24 chiffres)</Label>
                <div className="flex gap-2">
                  <Input
                    id="rib"
                    value={formData.rib}
                    onChange={(e) => setFormData({ ...formData, rib: e.target.value })}
                    placeholder="Entrez le RIB"
                    maxLength={24}
                    required
                  />
                  <Button type="button" variant="outline" onClick={generateRib}>
                    Générer
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="typeCompte">Type de compte</Label>
                  <Select
                    value={formData.typeCompte}
                    onValueChange={(value) => setFormData({ ...formData, typeCompte: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="COURANT">Courant</SelectItem>
                      <SelectItem value="EPARGNE">Épargne</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="solde">Solde initial (MAD)</Label>
                  <Input
                    id="solde"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.solde}
                    onChange={(e) => setFormData({ ...formData, solde: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Création...
                    </>
                  ) : (
                    "Créer le compte"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Liste des comptes ({filteredComptes.length})
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredComptes.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">Aucun compte trouvé</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>RIB</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Solde</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredComptes.map((compte) => (
                  <TableRow key={compte.id}>
                    <TableCell className="font-mono">{compte.rib}</TableCell>
                    <TableCell>
                      {compte.clientPrenom} {compte.clientNom}
                    </TableCell>
                    <TableCell>
                      <span className="rounded-full bg-secondary px-2 py-1 text-xs">{compte.typeCompte}</span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2 py-1 text-xs ${
                          compte.statut === "ACTIF"
                            ? "bg-success/20 text-success"
                            : "bg-destructive/20 text-destructive"
                        }`}
                      >
                        {compte.statut}
                      </span>
                    </TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      {compte.solde.toLocaleString("fr-FR")} MAD
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
