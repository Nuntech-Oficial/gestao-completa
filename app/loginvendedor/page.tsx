"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, LogIn, Headphones, MessageSquare, Target, TrendingUp } from "lucide-react"

export default function LoginVendedorPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("vendedor@demo.com")
  const [password, setPassword] = useState("demo123")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userRole", "sdr")
      localStorage.setItem("userName", "Maria Santos - SDR")
      router.push("/sdr")
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo/Brand */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
            <Headphones className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Acesso Vendedor</h1>
          <p className="text-muted-foreground">Sua fila de atendimento e metas</p>
        </div>

        {/* Features Preview */}
        <Card className="bg-green-50/50 border-green-200">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-green-900">Recursos do Vendedor/SDR:</h3>
              <div className="grid grid-cols-2 gap-2 text-xs text-green-700">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-3 w-3" />
                  <span>Fila de Atendimento</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="h-3 w-3" />
                  <span>Metas Pessoais</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3" />
                  <span>Performance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="h-3 w-3" />
                  <span>Omnichannel</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle>Login Vendedor/SDR</CardTitle>
            <CardDescription>Acesse sua fila e acompanhe suas metas</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail do Vendedor</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="vendedor@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm">
                  Lembrar de mim
                </Label>
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={loading}>
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Acessando Fila...
                  </div>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Acessar Minha Fila
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-sm font-medium">Credenciais de Demonstração:</p>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>E-mail: vendedor@demo.com</p>
                <p>Senha: demo123</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Button variant="link" onClick={() => router.push("/")} className="text-sm">
            ← Voltar para seleção de perfil
          </Button>
        </div>
      </div>
    </div>
  )
}
