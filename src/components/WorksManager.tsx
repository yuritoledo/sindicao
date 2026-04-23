import { useState } from "react"
import { storage } from "@/lib/storage"
import type { Work, Status } from "@/types"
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

export default function WorksManager() {
  const { role } = useAuth()
  const [works, setWorks] = useState<Work[]>(() => storage.getWorks())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingWork, setEditingWork] = useState<Work | null>(null)

  // Filtros
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (editingWork) {
      const updated = works.map(w => w.id === editingWork.id ? {
        ...w,
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        location: formData.get("location") as string,
        startDate: formData.get("startDate") as string,
        endDate: formData.get("endDate") as string,
      } : w)
      setWorks(updated)
      storage.saveWorks(updated)
    } else {
      const newWork: Work = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        location: formData.get("location") as string,
        startDate: formData.get("startDate") as string,
        endDate: formData.get("endDate") as string,
        status: "pending",
      }
      const updated = [newWork, ...works]
      setWorks(updated)
      storage.saveWorks(updated)
    }

    setIsDialogOpen(false)
    setEditingWork(null)
  }

  const handleUpdateStatus = (id: string, newStatus: Status) => {
    const updated = works.map(w => w.id === id ? { ...w, status: newStatus } : w)
    setWorks(updated)
    storage.saveWorks(updated)
  }

  const handleDelete = (id: string) => {
    const updated = works.filter(w => w.id !== id)
    setWorks(updated)
    storage.saveWorks(updated)
  }

  const getStatusBadge = (status: Work['status']) => {
    const variants: Record<Work['status'], "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      "in-progress": "default",
      completed: "outline",
      cancelled: "destructive",
    }
    return <Badge variant={variants[status]}>{status}</Badge>
  }

  const filteredWorks = works.filter(w => {
    const matchesSearch = w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         w.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || w.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Obras</h2>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) setEditingWork(null)
        }}>
          <DialogTrigger render={<Button>Nova Obra</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingWork ? "Editar Obra" : "Registrar Nova Obra"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" name="title" defaultValue={editingWork?.title} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Local</Label>
                <Input id="location" name="location" defaultValue={editingWork?.location} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Início</Label>
                  <Input id="startDate" name="startDate" type="date" defaultValue={editingWork?.startDate} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Previsão Fim</Label>
                  <Input id="endDate" name="endDate" type="date" defaultValue={editingWork?.endDate} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" name="description" defaultValue={editingWork?.description} required />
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
            placeholder="Buscar por título ou local..."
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
            <TableHead>Local</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Período</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredWorks.map((work) => (
            <TableRow key={work.id}>
              <TableCell className="font-medium">{work.title}</TableCell>
              <TableCell>{work.location}</TableCell>
              <TableCell>
                {role === 'manager' ? (
                  <Select
                    defaultValue={work.status}
                    onValueChange={(v) => handleUpdateStatus(work.id, v as Status)}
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
                  getStatusBadge(work.status)
                )}
              </TableCell>
              <TableCell>{work.startDate} até {work.endDate}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="ghost" size="icon-sm" onClick={() => {
                  setEditingWork(work)
                  setIsDialogOpen(true)
                }}>
                  <Edit className="h-4 w-4" />
                </Button>
                {role === 'manager' && (
                  <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => handleDelete(work.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
          {filteredWorks.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                Nenhuma obra encontrada.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
