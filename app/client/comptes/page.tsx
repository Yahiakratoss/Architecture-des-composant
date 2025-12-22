"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { clientApi, type Compte, type Operation } from "@/lib/api"
import { toast } from "sonner"
import { Loader2, CreditCard, ChevronLeft, ChevronRight, Eye } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function ClientComptesPage() {
  const [comptes, setComptes] = useState<Compte[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCompte, setSelectedCompte] = useState<Compte | null>(null)
  const [operations, setOperations] = useState<Operation[]>([])
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingOps, setIsLoadingOps] = useState(false)

  useEffect(() => {
    const fetchComptes = async () => {
      try {
        const data = await clientApi.getComptes()
        setComptes(data)
      } catch (error) {
        toast.error("Erreur de chargement des comptes")
      } finally {
        setIsLoading(false)
      }
    }
    fetchComptes()
  }, [])

  const fetchOperations = async (compteId: number, page: number) => {
    setIsLoadingOps(true)
    try {
      const data = await clientApi.getOperationsPage(compteId, page, 10)
      setOperations(data.content)
      setTotalPages(data.totalPages)
    } catch (error) {
      toast.error("Erreur de chargement des opérations")
    } finally {
      setIsLoadingOps(false)
    }
  }

  const handleViewOperations = (compte: Compte) => {
    setSelectedCompte(compte)
    setCurrentPage(0)
    fetchOperations(compte.id, 0)
    setIsDialogOpen(true)
  }

  const handlePageChange = (newPage: number) => {
    if (selectedCompte) {
      setCurrentPage(newPage)
      fetchOperations(selectedCompte.id, newPage)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mes Comptes</h1>
        <p className="text-muted-foreground">Consultez vos comptes et leurs opérations</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {isLoading ? (
          <div className="col-span-2 flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : comptes.length === 0 ? (
          <div className="col-span-2 py-8 text-center text-muted-foreground">Aucun compte disponible</div>
        ) : (
          comptes.map((compte) => (
            <Card key={compte.id} className="border-border/50 bg-card/50 transition-all hover:border-primary/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compte {compte.typeCompte}</CardTitle>
                <CreditCard className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-primary">{compte.solde.toLocaleString("fr-FR")} MAD</p>
                    <p className="font-mono text-sm text-muted-foreground">{compte.rib}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        compte.statut === "ACTIF" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                      }`}
                    >
                      {compte.statut}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => handleViewOperations(compte)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Voir opérations
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Opérations du compte {selectedCompte?.rib}</DialogTitle>
          </DialogHeader>
          {isLoadingOps ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : operations.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">Aucune opération</div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Montant</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {operations.map((op) => (
                    <TableRow key={op.id}>
                      <TableCell>
                        {new Date(op.dateOperation).toLocaleDateString("fr-FR", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${
                            op.typeOperation === "DEPOT"
                              ? "bg-success/20 text-success"
                              : op.typeOperation === "VIREMENT"
                                ? "bg-primary/20 text-primary"
                                : "bg-destructive/20 text-destructive"
                          }`}
                        >
                          {op.typeOperation}
                        </span>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate">{op.description || "-"}</TableCell>
                      <TableCell
                        className={`text-right font-bold ${
                          op.typeOperation === "DEPOT" ? "text-success" : "text-foreground"
                        }`}
                      >
                        {op.typeOperation === "DEPOT" ? "+" : "-"}
                        {op.montant.toLocaleString("fr-FR")} MAD
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 0}
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Précédent
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {currentPage + 1} sur {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage >= totalPages - 1}
                  >
                    Suivant
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
