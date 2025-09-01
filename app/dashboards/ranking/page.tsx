"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Trophy,
  Medal,
  Award,
  Star,
  Clock,
  Target,
  Download,
  Filter,
  Search,
  HelpCircle,
  ArrowLeft,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RankingPage() {
  const router = useRouter()
  const [periodo, setPeriodo] = useState("30d")
  const [departamento, setDepartamento] = useState("todos")

  const rankingData = [
    {
      posicao: 1,
      usuario: "Ana Silva",
      departamento: "Vendas",
      pontos: 892,
      atendimentos: 156,
      csat: 4.9,
      sla: 95,
      tma: 8.5,
      oportunidades: 28,
      conversao: 32.1,
      elegivel: true,
      avatar: "AS",
    },
    {
      posicao: 2,
      usuario: "Carlos Santos",
      departamento: "Suporte",
      pontos: 847,
      atendimentos: 142,
      csat: 4.8,
      sla: 88,
      tma: 9.2,
      oportunidades: 22,
      conversao: 27.3,
      elegivel: true,
      avatar: "CS",
    },
    {
      posicao: 3,
      usuario: "Maria Costa",
      departamento: "Vendas",
      pontos: 823,
      atendimentos: 138,
      csat: 4.7,
      sla: 92,
      tma: 10.1,
      oportunidades: 25,
      conversao: 28.0,
      elegivel: true,
      avatar: "MC",
    },
    {
      posicao: 4,
      usuario: "João Lima",
      departamento: "Suporte",
      pontos: 801,
      atendimentos: 134,
      csat: 4.6,
      sla: 87,
      tma: 11.3,
      oportunidades: 19,
      conversao: 26.3,
      elegivel: true,
      avatar: "JL",
    },
    {
      posicao: 5,
      usuario: "Pedro Silva",
      departamento: "Vendas",
      pontos: 789,
      atendimentos: 129,
      csat: 4.5,
      sla: 85,
      tma: 12.0,
      oportunidades: 21,
      conversao: 23.8,
      elegivel: true,
      avatar: "PS",
    },
    {
      posicao: 6,
      usuario: "Lucia Santos",
      departamento: "Suporte",
      pontos: 756,
      atendimentos: 98,
      csat: 4.8,
      sla: 90,
      tma: 9.8,
      oportunidades: 15,
      conversao: 20.0,
      elegivel: false,
      avatar: "LS",
    },
  ]

  const getPosicaoIcon = (posicao: number) => {
    switch (posicao) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{posicao}</span>
    }
  }

  const kpisAgregados = {
    timeElegivel: 83,
    csatMedio: 4.7,
    slaMedio: 89,
    tmaMedio: 10.2,
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.push("/dashboards")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Ranking & Metas (Incentivos)</h1>
                <p className="text-sm text-muted-foreground">
                  Acompanhe pontuação, metas e elegibilidade para premiação por usuário/departamento
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar CSV
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar PDF
              </Button>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Select value={periodo} onValueChange={setPeriodo}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hoje">Hoje</SelectItem>
                    <SelectItem value="7d">Últimos 7 dias</SelectItem>
                    <SelectItem value="30d">Últimos 30 dias</SelectItem>
                    <SelectItem value="mes">Este mês</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={departamento} onValueChange={setDepartamento}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Deptos</SelectItem>
                    <SelectItem value="vendas">Vendas</SelectItem>
                    <SelectItem value="suporte">Suporte</SelectItem>
                  </SelectContent>
                </Select>

                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar usuário..." className="pl-10" />
                </div>

                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Mais Filtros
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* KPIs Agregados */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{kpisAgregados.timeElegivel}%</div>
                <p className="text-sm text-muted-foreground">Time Elegível</p>
                <p className="text-xs text-muted-foreground">≥100 atendimentos/mês</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{kpisAgregados.csatMedio}</div>
                <p className="text-sm text-muted-foreground">CSAT Médio</p>
                <p className="text-xs text-muted-foreground">Satisfação geral</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{kpisAgregados.slaMedio}%</div>
                <p className="text-sm text-muted-foreground">SLA 1ª Resp.</p>
                <p className="text-xs text-muted-foreground">≤5 min média</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">{kpisAgregados.tmaMedio} min</div>
                <p className="text-sm text-muted-foreground">TMA Médio</p>
                <p className="text-xs text-muted-foreground">Tempo médio</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabela de Ranking */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Ranking de Performance</CardTitle>
                  <CardDescription>
                    Pontuação baseada em: CSAT (40%), SLA (25%), Atendimentos (20%), Conversão (15%)
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-4 w-4 ml-2 inline text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="max-w-sm">
                          <p className="font-medium mb-2">Fórmula de Pontuação:</p>
                          <p className="text-sm">
                            Pontos = (CSAT/5 × 40) + (SLA% × 25) + (Atendimentos × 20) + (Taxa Conversão × 15)
                          </p>
                          <p className="text-sm mt-2">
                            <strong>Elegibilidade:</strong> Mínimo 100 atendimentos/mês
                          </p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </CardDescription>
                </div>
                <div className="text-sm text-muted-foreground">
                  Top 3 do mês recebem premiação • Desempate: maior CSAT, depois maior %SLA
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="grid grid-cols-10 gap-4 p-4 border-b bg-muted/50 text-sm font-medium">
                  <div className="col-span-2">Usuário</div>
                  <div>Departamento</div>
                  <div className="text-center">
                    Pontos
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 ml-1 inline" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Pontuação calculada pela fórmula de incentivos</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="text-center">Atendimentos</div>
                  <div className="text-center">CSAT</div>
                  <div className="text-center">
                    % SLA
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 ml-1 inline" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Percentual de conversas com 1ª resposta ≤ 5 min</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="text-center">TMA (min)</div>
                  <div className="text-center">Oportunidades</div>
                  <div className="text-center">Elegível</div>
                </div>

                {rankingData.map((pessoa) => (
                  <div
                    key={pessoa.posicao}
                    className={`grid grid-cols-10 gap-4 p-4 border-b hover:bg-muted/50 ${
                      pessoa.posicao <= 3 ? "bg-gradient-to-r from-yellow-50 to-orange-50" : ""
                    }`}
                  >
                    <div className="col-span-2 flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8">{getPosicaoIcon(pessoa.posicao)}</div>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">{pessoa.avatar}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{pessoa.usuario}</span>
                    </div>
                    <div>
                      <Badge variant="outline" className="text-xs">
                        {pessoa.departamento}
                      </Badge>
                    </div>
                    <div className="text-center font-bold text-lg">{pessoa.pontos}</div>
                    <div className="text-center">{pessoa.atendimentos}</div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        {pessoa.csat}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Clock className="h-3 w-3 text-blue-500" />
                        {pessoa.sla}%
                      </div>
                    </div>
                    <div className="text-center">{pessoa.tma}</div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Target className="h-3 w-3 text-green-500" />
                        {pessoa.oportunidades}
                      </div>
                    </div>
                    <div className="text-center">
                      {pessoa.elegivel ? (
                        <Badge className="bg-green-100 text-green-800 text-xs">Sim</Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          Não
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Regras de Premiação */}
          <Card>
            <CardHeader>
              <CardTitle>Regras de Premiação</CardTitle>
              <CardDescription>Critérios para elegibilidade e premiação</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Critérios de Premiação</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Top 3 do mês recebem premiação</li>
                    <li>• Desempate: maior CSAT; depois maior %SLA</li>
                    <li>• Elegibilidade mínima: 100 atendimentos no mês</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Regras Anti-Gaming</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Ignorar conversas &lt; 30s de duração</li>
                    <li>• Excluir interações marcadas como automação do bot</li>
                    <li>• Auditar mudanças de status em lote</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  )
}
