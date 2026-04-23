import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockComplaints, mockWorks, mockFines, mockOccurrences } from "@/lib/mock-data"
import { AlertCircle, Hammer, FileText, Info } from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Reclamações Ativas",
      value: mockComplaints.filter(c => c.status !== 'completed').length,
      icon: AlertCircle,
      description: "Reclamações pendentes ou em andamento",
      color: "text-red-500"
    },
    {
      title: "Obras em Andamento",
      value: mockWorks.filter(w => w.status === 'in-progress').length,
      icon: Hammer,
      description: "Intervenções estruturais atuais",
      color: "text-blue-500"
    },
    {
      title: "Multas Pendentes",
      value: mockFines.filter(f => f.status === 'pending').length,
      icon: FileText,
      description: "Multas aguardando pagamento",
      color: "text-orange-500"
    },
    {
      title: "Ocorrências Recentes",
      value: mockOccurrences.length,
      icon: Info,
      description: "Registros nos últimos 7 dias",
      color: "text-green-500"
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
