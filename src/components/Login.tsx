import { useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import type { UserRole } from "@/contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Login() {
  const { login } = useAuth()
  const [selectedRole, setSelectedRole] = useState<UserRole>('resident')

  const handleLogin = () => {
    login(selectedRole)
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Portal do Condomínio</CardTitle>
          <CardDescription>
            Escolha seu perfil para acessar o portal.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <RadioGroup
            defaultValue="resident"
            onValueChange={(v) => setSelectedRole(v as UserRole)}
            className="grid gap-4"
          >
            <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-muted">
              <RadioGroupItem value="resident" id="resident" />
              <Label htmlFor="resident" className="flex-1 cursor-pointer">Morador</Label>
            </div>
            <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-muted">
              <RadioGroupItem value="manager" id="manager" />
              <Label htmlFor="manager" className="flex-1 cursor-pointer">Síndico / Admin</Label>
            </div>
          </RadioGroup>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleLogin}>Entrar</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
