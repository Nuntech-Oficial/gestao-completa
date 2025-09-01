"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  Users,
  MessageSquare,
  Clock,
  TrendingUp,
  Phone,
  Mail,
  MessageCircle,
  ArrowLeft,
  Filter,
  Download,
  RefreshCw,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

// Mock data for charts
const channelData = [
  { name: "WhatsApp", ativos: 45, receptivos: 32, total: 77 },
  { name: "Instagram", ativos: 28, receptivos: 41, total: 69 },
  { name: "Facebook", ativos: 22, receptivos: 18, total: 40 },
  { name: "Telefone", ativos: 15, receptivos: 8, total: 23 },
]

const closureReasonData = [
  { name: "Resolvido", value: 45, color: "#22c55e" },
  { name: "Vendido", value: 28, color: "#3b82f6" },
  { name: "Não Interessado", value: 15, color: "#f59e0b" },
  { name: "Sem Resposta", value: 12, color: "#ef4444" },
]

const departmentData = [
  { name: "Vendas", atendimentos: 85 },
  { name: "Suporte", atendimentos: 62 },
  { name: "Financeiro", atendimentos: 34 },
  { name: "Técnico", atendimentos: 28 },
]

const evolutionData = [
  { date: "01/12", atendimentos: 45 },
  { date: "02/12", atendimentos: 52 },
  { date: "03/12", atendimentos: 48 },
  { date: "04/12", atendimentos: 61 },
  { date: "05/12", atendimentos: 55 },
  { date: "06/12", atendimentos: 67 },
  { date: "07/12", atendimentos: 73 },
]

const peakHoursData = [
  { hour: "08h", seg: 12, ter: 15, qua: 18, qui: 14, sex: 22, sab: 8, dom: 5 },
  { hour: "09h", seg: 25, ter: 28, qua: 32, qui: 29, sex: 35, sab: 12, dom: 8 },
  { hour: "10h", seg: 35, ter: 38, qua: 42, qui: 39, sex: 45, sab: 18, dom: 12 },
  { hour: "11h", seg: 42, ter: 45, qua: 48, qui: 46, sex: 52, sab: 22, dom: 15 },
  { hour: "14h", seg: 38, ter: 41, qua: 44, qui: 42, sex: 48, sab: 25, dom: 18 },
  { hour: "15h", seg: 45, ter: 48, qua: 52, qui: 49, sex: 55, sab: 28, dom: 22 },
  { hour: "16h", seg: 52, ter: 55, qua: 58, qui: 56, sex: 62, sab: 32, dom: 25 },
  { hour: "17h", seg: 48, ter: 51, qua: 54, qui: 52, sex: 58, sab: 28, dom: 22 },
]

const agentData = [
  { name: "Maria Silva", atendimentos: 12 },
  { name: "João Santos", atendimentos: 9 },
  { name: "Ana Costa", atendimentos: 8 },
  { name: "Pedro Lima", atendimentos: 6 },
  { name: "Carla Souza", atendimentos: 5 },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [atividadeSDRs, setAtividadeSDRs] = useState([
    {
      id: 1,
      vendedor: "Maria Silva",
      acao: "Observação adicionada",
      ticket: "Cliente João - WhatsApp",
      detalhes: "Cliente interessado em mesa de jantar para 6 pessoas",
      timestamp: "14:32",
      tipo: "observacao",
    },
    {
      id: 2,
      vendedor: "João Santos",
      acao: "Ticket transferido",
      ticket: "Cliente Ana - Instagram",
      detalhes: "Transferido para departamento técnico",
      timestamp: "14:28",
      tipo: "transferencia",
    },
    {
      id: 3,
      vendedor: "Ana Costa",
      acao: "Resposta enviada",
      ticket: "Cliente Pedro - Facebook",
      detalhes: "Orçamento enviado para sofá retrátil",
      timestamp: "14:25",
      tipo: "resposta",
    },
  ])

  const kpis = [
    {
      title: "Total de Atendimentos",
      value: "1.247",
      change: "+12%",
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      title: "Receptivos",
      value: "789",
      change: "+8%",
      icon: Phone,
      color: "text-green-600",
    },
    {
      title: "Ativos",
      value: "458",
      change: "+15%",
      icon: Mail,
      color: "text-purple-600",
    },
    {
      title: "Pendentes",
      value: "23",
      change: "-5%",
      icon: Clock,
      color: "text-orange-600",
    },
    {
      title: "Atendentes Online",
      value: "12",
      change: "0%",
      icon: Users,
      color: "text-emerald-600",
    },
    {
      title: "Total de Contatos",
      value: "5.432",
      change: "+18%",
      icon: Users,
      color: "text-indigo-600",
    },
    {
      title: "Novos Contatos",
      value: "156",
      change: "+22%",
      icon: TrendingUp,
      color: "text-cyan-600",
    },
    {
      title: "Contatos Ativos",
      value: "234",
      change: "+7%",
      icon: MessageCircle,
      color: "text-pink-600",
    },
    {
      title: "TMA",
      value: "4m 32s",
      change: "-8%",
      icon: Clock,
      color: "text-amber-600",
    },
    {
      title: "1ª Resposta",
      value: "1m 45s",
      change: "-12%",
      icon: Clock,
      color: "text-teal-600",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard Administrativo</h1>
              <p className="text-sm text-muted-foreground">Visão geral do sistema e relatórios executivos</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Admin</Badge>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filtros:</span>
          </div>
          <Select defaultValue="7d">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hoje</SelectItem>
              <SelectItem value="7d">7 dias</SelectItem>
              <SelectItem value="30d">30 dias</SelectItem>
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all-users">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-users">Todos Usuários</SelectItem>
              <SelectItem value="maria">Maria Silva</SelectItem>
              <SelectItem value="joao">João Santos</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all-dept">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-dept">Todos Departamentos</SelectItem>
              <SelectItem value="vendas">Vendas</SelectItem>
              <SelectItem value="suporte">Suporte</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all-channels">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-channels">Todos Canais</SelectItem>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {kpis.map((kpi, index) => {
            const IconComponent = kpi.icon
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{kpi.title}</p>
                      <p className="text-2xl font-bold">{kpi.value}</p>
                      <p
                        className={`text-xs ${kpi.change.startsWith("+") ? "text-green-600" : kpi.change.startsWith("-") ? "text-red-600" : "text-muted-foreground"}`}
                      >
                        {kpi.change} vs período anterior
                      </p>
                    </div>
                    <IconComponent className={`h-8 w-8 ${kpi.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                Atividade dos SDRs em Tempo Real
              </CardTitle>
              <CardDescription>Últimas ações realizadas pela equipe de vendas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {atividadeSDRs.map((atividade) => (
                  <div key={atividade.id} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50">
                    <div
                      className={`h-2 w-2 rounded-full mt-2 ${
                        atividade.tipo === "observacao"
                          ? "bg-blue-500"
                          : atividade.tipo === "transferencia"
                            ? "bg-orange-500"
                            : "bg-green-500"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{atividade.vendedor}</span>
                        <Badge variant="outline" className="text-xs">
                          {atividade.acao}
                        </Badge>
                        <span className="text-xs text-muted-foreground ml-auto">{atividade.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{atividade.ticket}</p>
                      {atividade.detalhes && (
                        <p className="text-xs bg-muted/50 p-2 rounded italic">"{atividade.detalhes}"</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Performance da Equipe
              </CardTitle>
              <CardDescription>Métricas individuais dos SDRs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { nome: "Maria Silva", tickets: 12, observacoes: 8, conversoes: 3, status: "online" },
                  { nome: "João Santos", tickets: 9, observacoes: 5, conversoes: 2, status: "online" },
                  { nome: "Ana Costa", tickets: 8, observacoes: 6, conversoes: 1, status: "ocupado" },
                ].map((sdr, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{sdr.nome}</span>
                      <div className="flex items-center gap-1">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            sdr.status === "online" ? "bg-green-500" : "bg-yellow-500"
                          }`}
                        />
                        <span className="text-xs text-muted-foreground capitalize">{sdr.status}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium text-blue-600">{sdr.tickets}</div>
                        <div className="text-muted-foreground">Tickets</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium text-orange-600">{sdr.observacoes}</div>
                        <div className="text-muted-foreground">Obs.</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium text-green-600">{sdr.conversoes}</div>
                        <div className="text-muted-foreground">Vendas</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Channel Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Atendimento por Canal</CardTitle>
              <CardDescription>Distribuição de atendimentos ativos e receptivos</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={channelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="ativos" stackId="a" fill="#3b82f6" name="Ativos" />
                  <Bar dataKey="receptivos" stackId="a" fill="#22c55e" name="Receptivos" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Closure Reason Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Motivo de Fechamento</CardTitle>
              <CardDescription>Distribuição dos motivos de encerramento</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={closureReasonData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {closureReasonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Atendimento por Departamento</CardTitle>
              <CardDescription>Volume de atendimentos por área</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departmentData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />
                  <Bar dataKey="atendimentos" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Evolution Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Evolução de Atendimentos</CardTitle>
              <CardDescription>Tendência dos últimos 7 dias</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={evolutionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="atendimentos" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Active Agents Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Atendimentos Ativos por Atendente</CardTitle>
              <CardDescription>Distribuição atual em tempo real</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={agentData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />
                  <Bar dataKey="atendimentos" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Peak Hours Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle>Horários de Pico</CardTitle>
              <CardDescription>Mapa de calor dos atendimentos por horário</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {peakHoursData.map((hour, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-sm font-medium w-12">{hour.hour}</span>
                    <div className="flex gap-1 flex-1">
                      {Object.entries(hour)
                        .filter(([key]) => key !== "hour")
                        .map(([day, value], dayIndex) => {
                          const intensity = Math.min(value / 60, 1)
                          return (
                            <div
                              key={dayIndex}
                              className="h-6 flex-1 rounded-sm flex items-center justify-center text-xs font-medium"
                              style={{
                                backgroundColor: `rgba(59, 130, 246, ${intensity})`,
                                color: intensity > 0.5 ? "white" : "black",
                              }}
                            >
                              {value}
                            </div>
                          )
                        })}
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-2 mt-4">
                  <span className="text-xs text-muted-foreground">Seg</span>
                  <span className="text-xs text-muted-foreground">Ter</span>
                  <span className="text-xs text-muted-foreground">Qua</span>
                  <span className="text-xs text-muted-foreground">Qui</span>
                  <span className="text-xs text-muted-foreground">Sex</span>
                  <span className="text-xs text-muted-foreground">Sáb</span>
                  <span className="text-xs text-muted-foreground">Dom</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
