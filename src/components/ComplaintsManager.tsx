import { useState } from "react"
import { storage } from "@/lib/storage"
import type { Complaint, Status } from "@/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/AuthContext"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Edit, Search } from "lucide-react"

export default function ComplaintsManager() {
  const { role } = useAuth()
  const [complaints, setComplaints] = useState<Complaint[]>(() => storage.getComplaints())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null)

  // Filtros
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (editingComplaint) {
      const updated = complaints.map(c => c.id === editingComplaint.id ? {
        ...c,
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        residentName: formData.get("residentName") as string,
        unit: formData.get("unit") as string,
        updatedAt: new Date().toISOString(),
      } : c)
      setComplaints(updated)
      storage.saveComplaints(updated)
    } else {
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
      const updated = [newComplaint, ...complaints]
      setComplaints(updated)
      storage.saveComplaints(updated)
    }

    setIsDialogOpen(false)
    setEditingComplaint(null)
  }

  const handleUpdateStatus = (id: string, newStatus: Status) => {
    const updated = complaints.map(c => c.id === id ? { ...c, status: newStatus, updatedAt: new Date().toISOString() } : c)
    setComplaints(updated)
    storage.saveComplaints(updated)
  }

  const handleDelete = (id: string) => {
    const updated = complaints.filter(c => c.id !== id)
    setComplaints(updated)
    storage.saveComplaints(updated)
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

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.unit.includes(searchTerm)
    const matchesStatus = statusFilter === "all" || c.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Reclamações</h2>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) setEditingComplaint(null)
        }}>
          <DialogTrigger render={<Button>Nova Reclamação</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingComplaint ? "Editar Reclamação" : "Registrar Nova Reclamação"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" name="title" defaultValue={editingComplaint?.title} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="residentName">Morador</Label>
                  <Input id="residentName" name="residentName" defaultValue={editingComplaint?.residentName} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unidade</Label>
                  <Input id="unit" name="unit" defaultValue={editingComplaint?.unit} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" name="description" defaultValue={editingComplaint?.description} required />
              </div>
              <Button type="submit" className="w-full">Salvar</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título, morador ou unidade..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as Status | "all")}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="pending">Pendente</SelectItem>
            <SelectItem value="in-progress">Em Andamento</SelectItem>
            <SelectItem value="completed">Concluído</SelectItem>
            <SelectItem value="cancelled">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Título</TableHead>
            <TableHead>Morador/Unidade</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredComplaints.map((complaint) => (
            <TableRow key={complaint.id}>
              <TableCell className="font-medium">{complaint.title}</TableCell>
              <TableCell>{complaint.residentName} ({complaint.unit})</TableCell>
              <TableCell>
                {role === 'manager' ? (
                  <Select
                    defaultValue={complaint.status}
                    onValueChange={(v) => handleUpdateStatus(complaint.id, v as Status)}
                  >
                    <SelectTrigger className="w-[130px] h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="in-progress">Em Andamento</SelectItem>
                      <SelectItem value="completed">Concluído</SelectItem>
                      <SelectItem value="cancelled">Cancelado</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  getStatusBadge(complaint.status)
                )}
              </TableCell>
              <TableCell>{new Date(complaint.createdAt).toLocaleDateString()}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="ghost" size="icon-sm" onClick={() => {
                  setEditingComplaint(complaint)
                  setIsDialogOpen(true)
                }}>
                  <Edit className="h-4 w-4" />
                </Button>
                {role === 'manager' && (
                  <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => handleDelete(complaint.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
          {filteredComplaints.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                Nenhuma reclamação encontrada.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
