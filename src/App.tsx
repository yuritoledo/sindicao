import { AuthProvider, useAuth } from "@/contexts/AuthContext"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Dashboard from "@/components/Dashboard"
import ComplaintsManager from "@/components/ComplaintsManager"
import WorksManager from "@/components/WorksManager"
import FinesManager from "@/components/FinesManager"
import OccurrencesManager from "@/components/OccurrencesManager"
import Login from "@/components/Login"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

function MainApp() {
  const { isAuthenticated, role, logout } = useAuth()

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <header className="mb-10 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Portal do Condomínio</h1>
          <p className="text-muted-foreground">
            Gerenciamento de reclamações, obras, multas e ocorrências.
            <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              Perfil: {role === 'manager' ? 'Síndico' : 'Morador'}
            </span>
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </header>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="complaints">Reclamações</TabsTrigger>
          <TabsTrigger value="works">Obras</TabsTrigger>
          <TabsTrigger value="fines">Multas</TabsTrigger>
          <TabsTrigger value="occurrences">Ocorrências</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard" className="space-y-4">
          <Dashboard />
        </TabsContent>
        <TabsContent value="complaints" className="space-y-4">
          <ComplaintsManager />
        </TabsContent>
        <TabsContent value="works" className="space-y-4">
          <WorksManager />
        </TabsContent>
        <TabsContent value="fines" className="space-y-4">
          <FinesManager />
        </TabsContent>
        <TabsContent value="occurrences" className="space-y-4">
          <OccurrencesManager />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  )
}

export default App
