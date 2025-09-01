"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  BarChart,
  Bar,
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
import {
  Search,
  Download,
  Users,
  Target,
  TrendingUp,
  Phone,
  MessageSquare,
  HelpCircle,
  Clock,
  AlertTriangle,
} from "lucide-react"

const oportunidadesData = [
  { usuario: "Ana Silva", oportunidades: 45, conversao: 32, ticketMedio: 2500 },
  { usuario: "Carlos Santos", oportunidades: 38, conversao: 28, ticketMedio: 3200 },
  { usuario: "Maria Oliveira", oportunidades: 52, conversao: 41, ticketMedio: 2800 },
  { usuario: "João Costa", oportunidades: 29, conversao: 22, ticketMedio: 3500 },
]

const funnelData = [
  { etapa: "Leads", quantidade: 1200, conversao: 100 },
  { etapa: "Qualificados", quantidade: 480, conversao: 40 },
  { etapa: "Proposta", quantidade: 240, conversao: 20 },
  { etapa: "Negociação", quantidade: 120, conversao: 10 },
  { etapa: "Fechado", quantidade: 60, conversao: 5 },
]

const vendasData = [
  { mes: "Jan", receita: 125000, meta: 150000 },
  { mes: "Fev", receita: 142000, meta: 150000 },
  { mes: "Mar", receita: 158000, meta: 150000 },
  { mes: "Abr", receita: 134000, meta: 150000 },
  { mes: "Mai", receita: 167000, meta: 150000 },
  { mes: "Jun", receita: 189000, meta: 150000 },
]

const motivosPerda = [
  { motivo: "Preço alto", valor: 35, cor: "#ef4444" },
  { motivo: "Concorrência", valor: 28, cor: "#f97316" },
  { motivo: "Não qualificado", valor: 20, cor: "#eab308" },
  { motivo: "Timing", valor: 17, cor: "#22c55e" },
]

const atendimentosAoVivo = [
  { vendedor: "Ana Silva", ativos: 8, pendentes: 3, finalizados: 12, tma: "4:32" },
  { vendedor: "Carlos Santos", ativos: 5, pendentes: 1, finalizados: 18, tma: "3:45" },
  { vendedor: "Maria Oliveira", ativos: 12, pendentes: 5, finalizados: 8, tma: "5:12" },
  { vendedor: "João Costa", ativos: 3, pendentes: 2, finalizados: 15, tma: "3:28" },
]

const atendimentosKanban = {
  ativos: [
    { id: 1, cliente: "João Silva", canal: "WhatsApp", vendedor: "Ana Silva", tempo: "00:15:32", prioridade: "alta" },
    {
      id: 2,
      cliente: "Maria Santos",
      canal: "Instagram",
      vendedor: "Carlos Santos",
      tempo: "00:08:45",
      prioridade: "media",
    },
    { id: 3, cliente: "Pedro Costa", canal: "Facebook", vendedor: "Ana Silva", tempo: "00:22:18", prioridade: "baixa" },
    {
      id: 4,
      cliente: "Ana Oliveira",
      canal: "WhatsApp",
      vendedor: "Maria Oliveira",
      tempo: "00:05:12",
      prioridade: "alta",
    },
  ],
  pendentes: [
    { id: 5, cliente: "Carlos Lima", canal: "WhatsApp", vendedor: "João Costa", tempo: "01:45:22", prioridade: "alta" },
    {
      id: 6,
      cliente: "Lucia Ferreira",
      canal: "Instagram",
      vendedor: "Ana Silva",
      tempo: "00:32:15",
      prioridade: "media",
    },
    {
      id: 7,
      cliente: "Roberto Alves",
      canal: "Facebook",
      vendedor: "Carlos Santos",
      tempo: "02:18:45",
      prioridade: "alta",
    },
  ],
  finalizados: [
    {
      id: 8,
      cliente: "Sandra Rocha",
      canal: "WhatsApp",
      vendedor: "Maria Oliveira",
      tempo: "Finalizado",
      resultado: "venda",
    },
    {
      id: 9,
      cliente: "Paulo Mendes",
      canal: "Instagram",
      vendedor: "João Costa",
      tempo: "Finalizado",
      resultado: "follow-up",
    },
    {
      id: 10,
      cliente: "Carla Dias",
      canal: "Facebook",
      vendedor: "Ana Silva",
      tempo: "Finalizado",
      resultado: "venda",
    },
  ],
}

export default function DashboardsPage() {
  const [activeTab, setActiveTab] = useState("oportunidades")
  const [filtroUsuario, setFiltroUsuario] = useState("todos")
  const [filtroPeriodo, setFiltroPeriodo] = useState("30d")

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "alta":
        return "bg-red-100 text-red-800 border-red-200"
      case "media":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "baixa":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getCanalIcon = (canal: string) => {
    switch (canal) {
      case "WhatsApp":
        return "💬"
      case "Instagram":
        return "📷"
      case "Facebook":
        return "👥"
      default:
        return "📧"
    }
  }

  return (
    <TooltipProvider>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboards</h2>
          <div className="flex items-center space-x-2">
            <Select value={filtroPeriodo} onValueChange={setFiltroPeriodo}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Últimos 7 dias</SelectItem>
                <SelectItem value="30d">Últimos 30 dias</SelectItem>
                <SelectItem value="90d">Últimos 90 dias</SelectItem>
                <SelectItem value="custom">Personalizado</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="oportunidades">Oportunidades</TabsTrigger>
            <TabsTrigger value="vendas">Vendas</TabsTrigger>
            <TabsTrigger value="ao-vivo">Ao Vivo</TabsTrigger>
            <TabsTrigger value="consulta">Consulta</TabsTrigger>
            <TabsTrigger value="satisfacao">Satisfação</TabsTrigger>
            <TabsTrigger value="sla">SLA</TabsTrigger>
          </TabsList>

          <TabsContent value="oportunidades" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Oportunidades</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">164</div>
                  <p className="text-xs text-muted-foreground">+12% em relação ao mês anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taxa Conversão</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">36.6%</div>
                  <p className="text-xs text-muted-foreground">+2.1% em relação ao mês anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 3.000</div>
                  <p className="text-xs text-muted-foreground">+8% em relação ao mês anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Receita Potencial</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 492k</div>
                  <p className="text-xs text-muted-foreground">+15% em relação ao mês anterior</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Performance por Usuário</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={oportunidadesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="usuario" />
                      <YAxis />
                      <RechartsTooltip />
                      <Bar dataKey="oportunidades" fill="#3b82f6" />
                      <Bar dataKey="conversao" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funil de Conversão</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {funnelData.map((item, index) => (
                      <div key={item.etapa} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{item.etapa}</span>
                          <span className="text-sm text-muted-foreground">
                            {item.quantidade} ({item.conversao}%)
                          </span>
                        </div>
                        <Progress value={item.conversao} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vendas" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 1.015M</div>
                  <p className="text-xs text-muted-foreground">+18% em relação ao período anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Meta Atingida</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">112%</div>
                  <p className="text-xs text-muted-foreground">Meta: R$ 900k</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Vendas Fechadas</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">338</div>
                  <p className="text-xs text-muted-foreground">+22 em relação ao mês anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taxa de Fechamento</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28.2%</div>
                  <p className="text-xs text-muted-foreground">+3.1% em relação ao mês anterior</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Evolução da Receita vs Meta</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={vendasData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <RechartsTooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, ""]} />
                      <Line type="monotone" dataKey="receita" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="meta" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Motivos de Perda</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={motivosPerda}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ motivo, valor }) => `${motivo}: ${valor}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="valor"
                      >
                        {motivosPerda.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.cor} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ao-vivo" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-blue-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      Ativos
                    </CardTitle>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {atendimentosKanban.ativos.length}
                    </Badge>
                  </div>
                  <CardDescription>Atendimentos em andamento</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {atendimentosKanban.ativos.map((atendimento) => (
                    <div
                      key={atendimento.id}
                      className="p-3 border rounded-lg bg-card hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCanalIcon(atendimento.canal)}</span>
                          <div>
                            <p className="font-medium text-sm">{atendimento.cliente}</p>
                            <p className="text-xs text-muted-foreground">{atendimento.vendedor}</p>
                          </div>
                        </div>
                        <Badge className={`text-xs ${getPrioridadeColor(atendimento.prioridade)}`}>
                          {atendimento.prioridade}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {atendimento.tempo}
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" className="h-6 w-6 p-0 bg-transparent">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-6 w-6 p-0 bg-transparent">
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-yellow-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      Pendentes
                    </CardTitle>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      {atendimentosKanban.pendentes.length}
                    </Badge>
                  </div>
                  <CardDescription>Aguardando resposta do cliente</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {atendimentosKanban.pendentes.map((atendimento) => (
                    <div
                      key={atendimento.id}
                      className="p-3 border rounded-lg bg-card hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCanalIcon(atendimento.canal)}</span>
                          <div>
                            <p className="font-medium text-sm">{atendimento.cliente}</p>
                            <p className="text-xs text-muted-foreground">{atendimento.vendedor}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {atendimento.prioridade === "alta" && <AlertTriangle className="h-3 w-3 text-red-500" />}
                          <Badge className={`text-xs ${getPrioridadeColor(atendimento.prioridade)}`}>
                            {atendimento.prioridade}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {atendimento.tempo}
                        </div>
                        <Button size="sm" variant="outline" className="h-6 text-xs px-2 bg-transparent">
                          Retomar
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      Finalizados
                    </CardTitle>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {atendimentosKanban.finalizados.length}
                    </Badge>
                  </div>
                  <CardDescription>Últimos atendimentos concluídos</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {atendimentosKanban.finalizados.map((atendimento) => (
                    <div
                      key={atendimento.id}
                      className="p-3 border rounded-lg bg-card hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCanalIcon(atendimento.canal)}</span>
                          <div>
                            <p className="font-medium text-sm">{atendimento.cliente}</p>
                            <p className="text-xs text-muted-foreground">{atendimento.vendedor}</p>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            atendimento.resultado === "venda"
                              ? "bg-green-50 text-green-700"
                              : "bg-blue-50 text-blue-700"
                          }
                        >
                          {atendimento.resultado === "venda" ? "💰 Venda" : "📅 Follow-up"}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">Finalizado hoje</p>
                        <Button size="sm" variant="outline" className="h-6 text-xs px-2 bg-transparent">
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">TMA Geral</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4:12</div>
                  <p className="text-xs text-muted-foreground">-0:23 vs ontem</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Atendentes Online</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4/6</div>
                  <p className="text-xs text-muted-foreground">67% da equipe</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Fila de Espera</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-xs text-muted-foreground">Tempo médio: 1:45</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taxa Conversão Hoje</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">42%</div>
                  <p className="text-xs text-muted-foreground">+5% vs ontem</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="consulta" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Consulta de Atendimentos</CardTitle>
                <CardDescription>Busca avançada por ID, canal, usuário ou período</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <Input placeholder="ID do atendimento ou nome do cliente" className="flex-1" />
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Canal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Usuário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ana">Ana Silva</SelectItem>
                      <SelectItem value="carlos">Carlos Santos</SelectItem>
                      <SelectItem value="maria">Maria Oliveira</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>
                    <Search className="mr-2 h-4 w-4" />
                    Buscar
                  </Button>
                </div>

                <div className="border rounded-lg">
                  <div className="p-4 border-b bg-muted/50">
                    <p className="text-sm text-muted-foreground">Encontrados 247 atendimentos</p>
                  </div>
                  <div className="divide-y">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div key={item} className="p-4 hover:bg-muted/50">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">#ATD-{1000 + item} - João Silva</p>
                            <p className="text-sm text-muted-foreground">WhatsApp • Ana Silva • 15/06/2024 14:32</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">Finalizado</Badge>
                            <Button size="sm" variant="outline">
                              Ver Detalhes
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="satisfacao" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-medium">CSAT Médio</CardTitle>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">
                          Customer Satisfaction Score - Média das avaliações de satisfação dos clientes (escala 1-5)
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.2</div>
                  <p className="text-xs text-muted-foreground">+0.3 em relação ao mês anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-medium">Respostas</CardTitle>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">Total de pesquisas de satisfação respondidas pelos clientes</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1.247</div>
                  <p className="text-xs text-muted-foreground">Taxa de resposta: 68%</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-medium">Promotores</CardTitle>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">
                          Clientes que avaliaram com notas 4 e 5 - Satisfeitos e propensos a recomendar
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">72%</div>
                  <p className="text-xs text-muted-foreground">Notas 4 e 5</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-medium">Detratores</CardTitle>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">
                          Clientes que avaliaram com notas 1 e 2 - Insatisfeitos e podem prejudicar a reputação
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8%</div>
                  <p className="text-xs text-muted-foreground">Notas 1 e 2</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sla" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>SLA - Primeira Resposta</CardTitle>
                  <CardDescription>Meta: 5 minutos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Ana Silva</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">3:24</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          ✓
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Carlos Santos</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">4:12</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          ✓
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Maria Oliveira</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">6:45</span>
                        <Badge variant="outline" className="bg-red-50 text-red-700">
                          ✗
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SLA - Resolução</CardTitle>
                  <CardDescription>Meta: 24 horas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Vendas</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">18h 32m</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          ✓
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Suporte</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">22h 15m</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          ✓
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Financeiro</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">26h 08m</span>
                        <Badge variant="outline" className="bg-red-50 text-red-700">
                          ✗
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  )
}
