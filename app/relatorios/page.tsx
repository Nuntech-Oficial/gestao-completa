"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calendar, Users, TrendingUp, Star } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const executiveData = [
  { name: "Jan", atendimentos: 1240, vendas: 89000, satisfacao: 4.2 },
  { name: "Fev", atendimentos: 1380, vendas: 95000, satisfacao: 4.3 },
  { name: "Mar", atendimentos: 1520, vendas: 102000, satisfacao: 4.1 },
  { name: "Abr", atendimentos: 1680, vendas: 118000, satisfacao: 4.4 },
  { name: "Mai", atendimentos: 1890, vendas: 125000, satisfacao: 4.5 },
]

const sdrData = [
  { name: "João Silva", tickets: 145, conversao: 12.4, tma: "8m 30s", csat: 4.2 },
  { name: "Maria Santos", tickets: 132, conversao: 15.8, tma: "7m 45s", csat: 4.6 },
  { name: "Pedro Costa", tickets: 128, conversao: 11.2, tma: "9m 15s", csat: 4.1 },
  { name: "Ana Oliveira", tickets: 156, conversao: 14.3, tma: "8m 00s", csat: 4.4 },
]

const estoqueData = [
  { produto: "Produto A", entradas: 450, saidas: 380, saldo: 70, giro: 5.4 },
  { produto: "Produto B", entradas: 320, saidas: 295, saldo: 25, giro: 11.8 },
  { produto: "Produto C", entradas: 180, saidas: 165, saldo: 15, giro: 11.0 },
  { produto: "Produto D", entradas: 280, saidas: 240, saldo: 40, giro: 6.0 },
]

const csatData = [
  { name: "Muito Satisfeito", value: 45, color: "#22c55e" },
  { name: "Satisfeito", value: 32, color: "#84cc16" },
  { name: "Neutro", value: 15, color: "#eab308" },
  { name: "Insatisfeito", value: 6, color: "#f97316" },
  { name: "Muito Insatisfeito", value: 2, color: "#ef4444" },
]

export default function RelatoriosPage() {
  const [periodo, setPeriodo] = useState("30d")
  const [usuario, setUsuario] = useState("todos")
  const [departamento, setDepartamento] = useState("todos")

  const exportarRelatorio = (tipo: string, formato: string) => {
    // Simulação de exportação
    const filename = `relatorio_${tipo}_${new Date().toISOString().split("T")[0]}.${formato}`
    console.log(`Exportando ${filename}`)

    // Em uma implementação real, aqui seria feita a chamada para API
    const link = document.createElement("a")
    link.href = `data:text/plain;charset=utf-8,Relatório ${tipo} - ${formato.toUpperCase()}`
    link.download = filename
    link.click()
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Relatórios Avançados</h2>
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
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Select value={usuario} onValueChange={setUsuario}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos usuários</SelectItem>
              <SelectItem value="joao">João Silva</SelectItem>
              <SelectItem value="maria">Maria Santos</SelectItem>
              <SelectItem value="pedro">Pedro Costa</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="executivo" className="space-y-4">
        <TabsList>
          <TabsTrigger value="executivo">Resumo Executivo</TabsTrigger>
          <TabsTrigger value="sdr">Desempenho SDR</TabsTrigger>
          <TabsTrigger value="estoque">Relatório Estoque</TabsTrigger>
          <TabsTrigger value="csat">CSAT/SLA</TabsTrigger>
        </TabsList>

        <TabsContent value="executivo" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Atendimentos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8,710</div>
                <p className="text-xs text-muted-foreground">+12.5% em relação ao mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 529.000</div>
                <p className="text-xs text-muted-foreground">+8.2% em relação ao mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">CSAT Médio</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.3</div>
                <p className="text-xs text-muted-foreground">+0.2 pontos</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">SLA Cumprido</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94.2%</div>
                <p className="text-xs text-muted-foreground">-1.8% em relação ao mês anterior</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Evolução Mensal</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("executivo", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("executivo", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={executiveData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="atendimentos" stroke="#8884d8" />
                    <Line type="monotone" dataKey="vendas" stroke="#82ca9d" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Satisfação por Período</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={executiveData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="satisfacao" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sdr" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Desempenho Individual dos SDRs</CardTitle>
              <CardDescription>Métricas detalhadas por agente no período selecionado</CardDescription>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => exportarRelatorio("sdr", "pdf")}>
                  <FileText className="h-4 w-4 mr-2" />
                  PDF
                </Button>
                <Button size="sm" variant="outline" onClick={() => exportarRelatorio("sdr", "csv")}>
                  <Download className="h-4 w-4 mr-2" />
                  CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sdrData.map((sdr, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{sdr.name}</p>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{sdr.tickets} tickets</span>
                        <span>TMA: {sdr.tma}</span>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Conversão</p>
                        <Badge variant={sdr.conversao > 14 ? "default" : "secondary"}>{sdr.conversao}%</Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">CSAT</p>
                        <Badge variant={sdr.csat > 4.3 ? "default" : "secondary"}>{sdr.csat}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="estoque" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Relatório de Movimentação de Estoque</CardTitle>
              <CardDescription>Entradas, saídas e análise de giro por produto</CardDescription>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => exportarRelatorio("estoque", "pdf")}>
                  <FileText className="h-4 w-4 mr-2" />
                  PDF
                </Button>
                <Button size="sm" variant="outline" onClick={() => exportarRelatorio("estoque", "csv")}>
                  <Download className="h-4 w-4 mr-2" />
                  CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {estoqueData.map((item, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.produto}</p>
                      <p className="text-sm text-muted-foreground">SKU: {1000 + index}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Entradas</p>
                      <p className="font-medium text-green-600">+{item.entradas}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Saídas</p>
                      <p className="font-medium text-red-600">-{item.saidas}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Saldo</p>
                      <Badge variant={item.saldo < 30 ? "destructive" : "default"}>{item.saldo}</Badge>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Giro</p>
                      <p className="font-medium">{item.giro}x</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="csat" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição CSAT</CardTitle>
                <CardDescription>Avaliações de satisfação no período</CardDescription>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => exportarRelatorio("csat", "pdf")}>
                    <FileText className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => exportarRelatorio("csat", "csv")}>
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={csatData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {csatData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas SLA</CardTitle>
                <CardDescription>Cumprimento de SLA por departamento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Vendas</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-secondary rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "96%" }}></div>
                      </div>
                      <span className="text-sm font-medium">96%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Suporte</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-secondary rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "89%" }}></div>
                      </div>
                      <span className="text-sm font-medium">89%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Financeiro</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-secondary rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "98%" }}></div>
                      </div>
                      <span className="text-sm font-medium">98%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Técnico</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-secondary rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                      </div>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
