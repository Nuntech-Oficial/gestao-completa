"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, LogIn, Package, Scan, FileText, BarChart } from "lucide-react"

export default function LoginEstoquistaPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("estoque@demo.com")
  const [password, setPassword] = useState("demo123")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userRole", "estoquista")
      localStorage.setItem("userName", "Carlos Oliveira - Estoquista")
      router.push("/estoque")
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-background to-amber-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo/Brand */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center">
            <Package className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Acesso Estoquista</h1>
          <p className="text-muted-foreground">Gestão completa do inventário</p>
        </div>

        {/* Features Preview */}
        <Card className="bg-orange-50/50 border-orange-200">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-orange-900">Recursos do Estoquista:</h3>
              <div className="grid grid-cols-2 gap-2 text-xs text-orange-700">
                <div className="flex items-center gap-2">
                  <Package className="h-3 w-3" />
                  <span>Cadastro Produtos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Scan className="h-3 w-3" />
                  <span>Entrada por NF</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-3 w-3" />
                  <span>Movimentações</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart className="h-3 w-3" />
                  <span>Relatórios</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle>Login Estoquista</CardTitle>
            <CardDescription>Acesse o sistema de gestão de estoque</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail do Estoquista</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="estoque@empresa.com"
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

              <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700" disabled={loading}>
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Acessando Estoque...
                  </div>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Acessar Sistema Estoque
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
                <p>E-mail: estoque@demo.com</p>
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
