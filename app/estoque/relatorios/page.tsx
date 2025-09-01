"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { ArrowLeft, Download, TrendingUp, TrendingDown, Package, AlertTriangle, HelpCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function RelatoriosPage() {
  const router = useRouter()

  const stockByCategory = [
    { category: "Sofás", quantity: 247, value: 145680.5, percentage: 45 },
    { category: "Cozinhas", quantity: 156, value: 298340.0, percentage: 35 },
    { category: "Guarda-roupas", quantity: 89, value: 78920.3, percentage: 20 },
  ]

  const topProducts = [
    { name: "Sofá 3 Lugares Nogueira", sold: 45, revenue: 89780.5, stock: 12 },
    { name: "Cozinha Planejada Branca", sold: 28, revenue: 124567.1, stock: 8 },
    { name: "Guarda-roupa 4 Portas Oak", sold: 34, revenue: 76786.6, stock: 15 },
    { name: "Mesa de Jantar 6 Lugares", sold: 18, revenue: 27840.2, stock: 23 },
    { name: "Rack para TV 55''", sold: 67, revenue: 24350.0, stock: 34 },
  ]

  const lowStockProducts = [
    { name: "Sofá Retrátil Cinza", current: 2, minimum: 8, supplier: "Móveis Sul", lastOrder: "2024-11-15" },
    { name: "Cozinha Compacta Branca", current: 1, minimum: 5, supplier: "Planejados Norte", lastOrder: "2024-11-20" },
    {
      name: "Guarda-roupa Casal Espelhado",
      current: 3,
      minimum: 10,
      supplier: "Madeira & Cia",
      lastOrder: "2024-11-10",
    },
    { name: "Mesa Centro Vidro", current: 4, minimum: 12, supplier: "Design Móveis", lastOrder: "2024-11-25" },
    {
      name: "Poltrona Reclinável Couro",
      current: 1,
      minimum: 6,
      supplier: "Estofados Premium",
      lastOrder: "2024-11-18",
    },
  ]

  const monthlyMovements = [
    { month: "Jul", entradas: 1200, saidas: 980, saldo: 220 },
    { month: "Ago", entradas: 1450, saidas: 1120, saldo: 330 },
    { month: "Set", entradas: 1100, saidas: 1340, saldo: -240 },
    { month: "Out", entradas: 1680, saidas: 1250, saldo: 430 },
    { month: "Nov", entradas: 1320, saidas: 1180, saldo: 140 },
    { month: "Dez", entradas: 1580, saidas: 1420, saldo: 160 },
  ]

  const accuracyData = [
    { product: "Sofá 3 Lugares Nogueira", theoretical: 12, physical: 11, accuracy: 91.7 },
    { product: "Cozinha Planejada Branca", theoretical: 8, physical: 8, accuracy: 100.0 },
    { product: "Guarda-roupa 4 Portas Oak", theoretical: 15, physical: 16, accuracy: 106.7 },
    { product: "Mesa de Jantar 6 Lugares", theoretical: 23, physical: 22, accuracy: 95.7 },
    { product: "Rack para TV 55''", theoretical: 34, physical: 33, accuracy: 97.1 },
  ]

  const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/estoque")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Relatórios de Estoque</h1>
              <p className="text-sm text-muted-foreground">Análises e indicadores de performance</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="30d">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 dias</SelectItem>
                <SelectItem value="30d">30 dias</SelectItem>
                <SelectItem value="90d">90 dias</SelectItem>
                <SelectItem value="1y">1 ano</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="products">Top Produtos</TabsTrigger>
            <TabsTrigger value="movements">Movimentações</TabsTrigger>
            <TabsTrigger value="accuracy">Acurácia</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* KPI Cards */}
            <TooltipProvider>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-sm text-muted-foreground">Valor Total</p>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">
                                Valor total do estoque baseado no custo médio de aquisição dos produtos
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <p className="text-2xl font-bold">R$ 522.940</p>
                        <p className="text-xs text-green-600">+12% vs mês anterior</p>
                      </div>
                      <Package className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-sm text-muted-foreground">Giro de Estoque</p>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">
                                Quantas vezes o estoque é renovado por ano. Indica a eficiência das vendas
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <p className="text-2xl font-bold">2.8x</p>
                        <p className="text-xs text-green-600">+0.3x vs mês anterior</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-sm text-muted-foreground">Acurácia Média</p>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">
                                Percentual de precisão entre o estoque teórico (sistema) e físico (contagem)
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <p className="text-2xl font-bold">96.2%</p>
                        <p className="text-xs text-yellow-600">-0.8% vs mês anterior</p>
                      </div>
                      <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-sm text-muted-foreground">Ruptura</p>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">
                                Percentual de produtos em falta no estoque que deveriam estar disponíveis
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <p className="text-2xl font-bold">3.4%</p>
                        <p className="text-xs text-red-600">+1.2% vs mês anterior</p>
                      </div>
                      <TrendingDown className="h-8 w-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TooltipProvider>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Stock by Category */}
              <Card>
                <CardHeader>
                  <CardTitle>Estoque por Categoria</CardTitle>
                  <CardDescription>Distribuição do inventário por categoria de móveis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={stockByCategory}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percentage }) => `${category} ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="quantity"
                      >
                        {stockByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Low Stock Alert */}
              <Card>
                <CardHeader>
                  <CardTitle>Móveis com Baixo Estoque</CardTitle>
                  <CardDescription>Itens que precisam de reposição urgente</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockProducts.slice(0, 5).map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.supplier}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">
                            <span className="font-medium text-red-600">{product.current}</span> /{" "}
                            <span className="text-muted-foreground">{product.minimum}</span>
                          </p>
                          <Badge variant="destructive" className="text-xs">
                            Crítico
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Produtos por Vendas</CardTitle>
                <CardDescription>Produtos com melhor performance no período</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Posição</TableHead>
                      <TableHead>Produto</TableHead>
                      <TableHead>Vendas (Qtd)</TableHead>
                      <TableHead>Receita</TableHead>
                      <TableHead>Estoque Atual</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProducts.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="w-8 h-8 rounded-full p-0 flex items-center justify-center"
                          >
                            {index + 1}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.sold}</TableCell>
                        <TableCell>R$ {product.revenue.toFixed(2)}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            Normal
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="movements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Movimentações Mensais</CardTitle>
                <CardDescription>Evolução das entradas e saídas de estoque</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={monthlyMovements}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="entradas" stroke="#22c55e" name="Entradas" strokeWidth={2} />
                    <Line type="monotone" dataKey="saidas" stroke="#ef4444" name="Saídas" strokeWidth={2} />
                    <Line type="monotone" dataKey="saldo" stroke="#3b82f6" name="Saldo" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="accuracy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acurácia do Estoque</CardTitle>
                <CardDescription>Comparação entre estoque teórico e físico de móveis</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead>Estoque Teórico</TableHead>
                      <TableHead>Estoque Físico</TableHead>
                      <TableHead>Diferença</TableHead>
                      <TableHead>Acurácia</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {accuracyData.map((item, index) => {
                      const difference = item.physical - item.theoretical
                      const isAccurate = Math.abs(difference) <= 1
                      return (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{item.product}</TableCell>
                          <TableCell>{item.theoretical}</TableCell>
                          <TableCell>{item.physical}</TableCell>
                          <TableCell>
                            <span className={difference >= 0 ? "text-green-600" : "text-red-600"}>
                              {difference >= 0 ? "+" : ""}
                              {difference}
                            </span>
                          </TableCell>
                          <TableCell>{item.accuracy.toFixed(1)}%</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={isAccurate ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
                            >
                              {isAccurate ? "OK" : "Revisar"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
