import { useState } from "react"
import { mockComplaints } from "@/lib/mock-data"
import type { Complaint } from "@/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function ComplaintsManager() {
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newComplaint: Complaint = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      residentName: formData.get("residentName") as string,
      unit: formData.get("unit") as string,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setComplaints([newComplaint, ...complaints])
    setIsDialogOpen(false)
  }

  const getStatusBadge = (status: Complaint['status']) => {
    const variants: Record<Complaint['status'], "default" | "secondary" | "destructive" | "outline"> = {
      pending: "destructive",
      "in-progress": "secondary",
      completed: "default",
      cancelled: "outline",
    }
    return <Badge variant={variants[status]}>{status}</Badge>
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Reclamações</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={<Button>Nova Reclamação</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Nova Reclamação</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="residentName">Morador</Label>
                  <Input id="residentName" name="residentName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unidade</Label>
                  <Input id="unit" name="unit" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" name="description" required />
              </div>
              <Button type="submit" className="w-full">Salvar</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Título</TableHead>
            <TableHead>Morador/Unidade</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {complaints.map((complaint) => (
            <TableRow key={complaint.id}>
              <TableCell className="font-medium">{complaint.title}</TableCell>
              <TableCell>{complaint.residentName} ({complaint.unit})</TableCell>
              <TableCell>{getStatusBadge(complaint.status)}</TableCell>
              <TableCell>{new Date(complaint.createdAt).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
