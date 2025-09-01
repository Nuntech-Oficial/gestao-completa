"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Users, TrendingUp, Star, Package, HelpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Dados específicos do vendedor logado (João Silva)
const minhasVendasData = [
  { name: "Jan", vendas: 12, valor: 45000, clientes: 8, conversao: 15.2 },
  { name: "Fev", vendas: 15, valor: 52000, clientes: 10, conversao: 18.1 },
  { name: "Mar", vendas: 18, valor: 68000, clientes: 12, conversao: 22.5 },
  { name: "Abr", vendas: 22, valor: 78000, clientes: 15, conversao: 25.8 },
  { name: "Mai", vendas: 28, valor: 95000, clientes: 18, conversao: 28.4 },
]

const meusProdutosData = [
  { produto: "Sofá 3 Lugares", vendas: 8, valor: 32000, comissao: 3200 },
  { produto: "Cozinha Planejada", vendas: 5, valor: 45000, comissao: 4500 },
  { produto: "Guarda-roupa Casal", vendas: 12, valor: 24000, comissao: 2400 },
  { produto: "Mesa de Jantar", vendas: 6, valor: 18000, comissao: 1800 },
]

const meuFunilData = [
  { name: "Novo Lead", value: 45, color: "#3b82f6" },
  { name: "Contato Feito", value: 32, color: "#8b5cf6" },
  { name: "Orçamento Enviado", value: 28, color: "#f59e0b" },
  { name: "Negociação", value: 15, color: "#10b981" },
  { name: "Fechado", value: 12, color: "#22c55e" },
  { name: "Ghost 👻", value: 8, color: "#6b7280" },
]

const meusPedidos = [
  {
    numero: "PED-2024-001",
    cliente: "Maria Silva",
    produto: "Sofá 3 Lugares",
    valor: 4500,
    status: "Entregue",
    data: "15/05/2024",
  },
  {
    numero: "PED-2024-002",
    cliente: "João Santos",
    produto: "Cozinha Planejada",
    valor: 12000,
    status: "Produção",
    data: "18/05/2024",
  },
  {
    numero: "PED-2024-003",
    cliente: "Ana Costa",
    produto: "Guarda-roupa",
    valor: 2800,
    status: "Montagem",
    data: "20/05/2024",
  },
  {
    numero: "PED-2024-004",
    cliente: "Pedro Lima",
    produto: "Mesa Jantar",
    valor: 3200,
    status: "Entregue",
    data: "22/05/2024",
  },
]

export default function RelatoriosVendedorPage() {
  const [periodo, setPeriodo] = useState("30d")

  const exportarRelatorio = (tipo: string, formato: string) => {
    const filename = `meu_relatorio_${tipo}_${new Date().toISOString().split("T")[0]}.${formato}`
    console.log(`Exportando ${filename}`)

    const link = document.createElement("a")
    link.href = `data:text/plain;charset=utf-8,Meu Relatório ${tipo} - ${formato.toUpperCase()}`
    link.download = filename
    link.click()
  }

  return (
    <TooltipProvider>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Meus Relatórios</h2>
          <div className="flex items-center space-x-2">
            <Select value={periodo} onValueChange={setPeriodo}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hoje">Hoje</SelectItem>
                <SelectItem value="7d">7 dias</SelectItem>
                <SelectItem value="30d">30 dias</SelectItem>
                <SelectItem value="90d">90 dias</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="vendas" className="space-y-4">
          <TabsList>
            <TabsTrigger value="vendas">Minhas Vendas</TabsTrigger>
            <TabsTrigger value="produtos">Produtos Vendidos</TabsTrigger>
            <TabsTrigger value="funil">Meu Funil</TabsTrigger>
            <TabsTrigger value="pedidos">Meus Pedidos</TabsTrigger>
          </TabsList>

          <TabsContent value="vendas" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Vendas do Mês
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Total de vendas fechadas no mês atual</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28</div>
                  <p className="text-xs text-muted-foreground">+27% em relação ao mês anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Faturamento
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Valor total das suas vendas no período</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 95.000</div>
                  <p className="text-xs text-muted-foreground">+22% em relação ao mês anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Taxa Conversão
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Percentual de leads que se tornaram vendas</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28.4%</div>
                  <p className="text-xs text-muted-foreground">+3.2% em relação ao mês anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    Comissão
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Sua comissão total no período</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 9.500</div>
                  <p className="text-xs text-muted-foreground">10% sobre vendas</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Evolução das Minhas Vendas</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("vendas", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("vendas", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={minhasVendasData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="vendas" stroke="#3b82f6" name="Vendas" />
                    <Line type="monotone" dataKey="conversao" stroke="#10b981" name="Conversão %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="produtos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Produtos que Mais Vendo</CardTitle>
                <CardDescription>Ranking dos seus produtos por vendas e comissão</CardDescription>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("produtos", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("produtos", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meusProdutosData.map((produto, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{produto.produto}</p>
                        <p className="text-sm text-muted-foreground">{produto.vendas} vendas</p>
                      </div>
                      <div className="flex gap-4 items-center">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Faturamento</p>
                          <p className="font-medium">R$ {produto.valor.toLocaleString()}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Minha Comissão</p>
                          <Badge variant="default">R$ {produto.comissao.toLocaleString()}</Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funil" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Meu Funil de Vendas</CardTitle>
                <CardDescription>Distribuição dos seus clientes por etapa</CardDescription>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("funil", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("funil", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={meuFunilData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {meuFunilData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pedidos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Meus Pedidos Recentes</CardTitle>
                <CardDescription>Histórico dos seus pedidos com números de controle</CardDescription>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("pedidos", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("pedidos", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meusPedidos.map((pedido, index) => (
                    <div key={index} className="grid grid-cols-6 gap-4 p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{pedido.numero}</p>
                        <p className="text-sm text-muted-foreground">{pedido.data}</p>
                      </div>
                      <div>
                        <p className="font-medium">{pedido.cliente}</p>
                        <p className="text-sm text-muted-foreground">Cliente</p>
                      </div>
                      <div>
                        <p className="font-medium">{pedido.produto}</p>
                        <p className="text-sm text-muted-foreground">Produto</p>
                      </div>
                      <div>
                        <p className="font-medium">R$ {pedido.valor.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Valor</p>
                      </div>
                      <div>
                        <Badge
                          variant={
                            pedido.status === "Entregue"
                              ? "default"
                              : pedido.status === "Produção"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {pedido.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-medium text-green-600">R$ {(pedido.valor * 0.1).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Comissão</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  )
}
