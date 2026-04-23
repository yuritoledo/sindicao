import { useState } from "react"
import { storage } from "@/lib/storage"
import type { Occurrence } from "@/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function OccurrencesManager() {
  const [occurrences, setOccurrences] = useState<Occurrence[]>(() => storage.getOccurrences())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [type, setType] = useState<Occurrence['type']>('maintenance')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newOccurrence: Occurrence = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      location: formData.get("location") as string,
      type: type,
      date: new Date().toISOString(),
    }
    const updated = [newOccurrence, ...occurrences]
    setOccurrences(updated)
    storage.saveOccurrences(updated)
    setIsDialogOpen(false)
  }

  const getTypeBadge = (type: Occurrence['type']) => {
    const variants: Record<Occurrence['type'], "default" | "secondary" | "destructive" | "outline"> = {
      maintenance: "secondary",
      security: "destructive",
      event: "default",
      other: "outline",
    }
    return <Badge variant={variants[type]}>{type}</Badge>
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Ocorrências Gerais</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={<Button variant="outline">Nova Ocorrência</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Nova Ocorrência</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Local</Label>
                  <Input id="location" name="location" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo</Label>
                  <Select onValueChange={(v) => setType(v as Occurrence['type'])} defaultValue="maintenance">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maintenance">Manutenção</SelectItem>
                      <SelectItem value="security">Segurança</SelectItem>
                      <SelectItem value="event">Evento</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" name="description" required />
              </div>
              <Button type="submit" className="w-full">Registrar</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Título</TableHead>
            <TableHead>Local</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Data</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {occurrences.map((occurrence) => (
            <TableRow key={occurrence.id}>
              <TableCell className="font-medium">{occurrence.title}</TableCell>
              <TableCell>{occurrence.location}</TableCell>
              <TableCell>{getTypeBadge(occurrence.type)}</TableCell>
              <TableCell>{new Date(occurrence.date).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
