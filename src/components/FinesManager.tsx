import { useState } from "react"
import { storage } from "@/lib/storage"
import type { Fine } from "@/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function FinesManager() {
  const [fines, setFines] = useState<Fine[]>(() => storage.getFines())
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newFine: Fine = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.get("title") as string,
      residentName: formData.get("residentName") as string,
      unit: formData.get("unit") as string,
      amount: parseFloat(formData.get("amount") as string),
      date: formData.get("date") as string,
      status: "pending",
      reason: formData.get("reason") as string,
    }
    const updated = [newFine, ...fines]
    setFines(updated)
    storage.saveFines(updated)
    setIsDialogOpen(false)
  }

  const getStatusBadge = (status: Fine['status']) => {
    const variants: Record<Fine['status'], "default" | "secondary" | "destructive" | "outline"> = {
      pending: "destructive",
      paid: "default",
      cancelled: "secondary",
    }
    return <Badge variant={variants[status]}>{status}</Badge>
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Multas</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={<Button variant="destructive">Nova Multa</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Aplicar Nova Multa</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título/Infração</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="residentName">Infrator</Label>
                  <Input id="residentName" name="residentName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unidade</Label>
                  <Input id="unit" name="unit" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Valor (R$)</Label>
                  <Input id="amount" name="amount" type="number" step="0.01" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Data</Label>
                  <Input id="date" name="date" type="date" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Motivo/Justificativa</Label>
                <Textarea id="reason" name="reason" required />
              </div>
              <Button type="submit" variant="destructive" className="w-full">Confirmar Multa</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Infração</TableHead>
            <TableHead>Infrator (Unidade)</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fines.map((fine) => (
            <TableRow key={fine.id}>
              <TableCell className="font-medium">{fine.title}</TableCell>
              <TableCell>{fine.residentName} ({fine.unit})</TableCell>
              <TableCell>R$ {fine.amount.toFixed(2)}</TableCell>
              <TableCell>{getStatusBadge(fine.status)}</TableCell>
              <TableCell>{fine.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
