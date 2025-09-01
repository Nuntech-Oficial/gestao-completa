"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import {
  MessageSquare,
  TrendingUp,
  ArrowLeft,
  Instagram,
  Facebook,
  MessageCircle,
  Clock,
  Star,
  UserPlus,
  Target,
  HelpCircle,
  CheckCircle,
  DollarSign,
  Phone,
  MapPin,
  Ghost,
  ArrowRight,
  Thermometer,
  Package,
  Sofa,
  Home,
  Bed,
  ChefHat,
  Shirt,
  Users,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SDRDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("kanban")
  const [observacoes, setObservacoes] = useState<Record<string, string>>({})

  const clientesKanban = [
    {
      id: 1,
      nome: "Maria Silva",
      tipoMovel: "Cozinha Planejada",
      valorEstimado: "R$ 15.000",
      ultimaInteracao: "2 horas",
      canal: "whatsapp",
      proximaAcao: "Enviar projeto 3D",
      temperatura: "quente",
      status: "novo-lead",
      observacao: "",
    },
    {
      id: 2,
      nome: "João Santos",
      tipoMovel: "Guarda-roupa",
      valorEstimado: "R$ 8.500",
      ultimaInteracao: "1 dia",
      canal: "instagram",
      proximaAcao: "Agendar visita técnica",
      temperatura: "morno",
      status: "contato-feito",
      observacao: "",
    },
    {
      id: 3,
      nome: "Ana Costa",
      tipoMovel: "Sofá sob medida",
      valorEstimado: "R$ 4.200",
      ultimaInteracao: "3 horas",
      canal: "whatsapp",
      proximaAcao: "Confirmar medidas",
      temperatura: "quente",
      status: "proposta-enviada",
      observacao: "",
    },
    {
      id: 4,
      nome: "Carlos Oliveira",
      tipoMovel: "Estante para TV",
      valorEstimado: "R$ 2.800",
      ultimaInteracao: "5 dias",
      canal: "facebook",
      proximaAcao: "Reagendar contato",
      temperatura: "frio",
      status: "ghost",
      observacao: "Cliente visualizou orçamento mas não respondeu",
      motivoGhost: "Visualizou proposta, não respondeu",
      diasGhost: 5,
    },
  ]

  const colunas = [
    {
      id: "novo-lead",
      titulo: "Novo Lead",
      cor: "bg-blue-500",
      clientes: clientesKanban.filter((c) => c.status === "novo-lead"),
    },
    {
      id: "contato-feito",
      titulo: "Contato Feito",
      cor: "bg-yellow-500",
      clientes: clientesKanban.filter((c) => c.status === "contato-feito"),
    },
    {
      id: "proposta-enviada",
      titulo: "Proposta Enviada",
      cor: "bg-purple-500",
      clientes: clientesKanban.filter((c) => c.status === "proposta-enviada"),
    },
    {
      id: "negociacao",
      titulo: "Negociação",
      cor: "bg-orange-500",
      clientes: clientesKanban.filter((c) => c.status === "negociacao"),
    },
    {
      id: "fechado",
      titulo: "Fechado",
      cor: "bg-green-500",
      clientes: clientesKanban.filter((c) => c.status === "fechado"),
    },
    {
      id: "ghost",
      titulo: "Ghost 👻",
      cor: "bg-gray-500",
      clientes: clientesKanban.filter((c) => c.status === "ghost"),
    },
  ]

  const kpisVendedor = [
    {
      titulo: "Vendas do Mês",
      valor: "R$ 45.200",
      meta: "R$ 50.000",
      progresso: 90,
      tooltip: "Total de vendas fechadas no mês atual. Meta: R$ 50.000",
      icon: DollarSign,
    },
    {
      titulo: "Clientes Ativos",
      valor: "23",
      meta: "25",
      progresso: 92,
      tooltip: "Número de clientes com propostas em andamento",
      icon: Users,
    },
    {
      titulo: "CSAT Pessoal",
      valor: "4.8",
      meta: "4.5",
      progresso: 100,
      tooltip: "CSAT: Customer Satisfaction Score - Nota média de satisfação dos seus clientes (1-5 estrelas)",
      icon: Star,
    },
    {
      titulo: "Taxa Conversão",
      valor: "18%",
      meta: "15%",
      progresso: 100,
      tooltip: "Percentual de leads que se tornaram vendas fechadas",
      icon: TrendingUp,
    },
  ]

  const getChannelIcon = (canal: string) => {
    switch (canal) {
      case "whatsapp":
        return <MessageCircle className="h-4 w-4 text-green-600" />
      case "instagram":
        return <Instagram className="h-4 w-4 text-pink-600" />
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const getTemperaturaIcon = (temperatura: string) => {
    switch (temperatura) {
      case "quente":
        return <Thermometer className="h-4 w-4 text-red-500" />
      case "morno":
        return <Thermometer className="h-4 w-4 text-yellow-500" />
      case "frio":
        return <Thermometer className="h-4 w-4 text-blue-500" />
      default:
        return <Thermometer className="h-4 w-4 text-gray-500" />
    }
  }

  const getTipoMovelIcon = (tipo: string) => {
    if (tipo.includes("Cozinha")) return <ChefHat className="h-4 w-4" />
    if (tipo.includes("Guarda-roupa") || tipo.includes("Armário")) return <Shirt className="h-4 w-4" />
    if (tipo.includes("Sofá")) return <Sofa className="h-4 w-4" />
    if (tipo.includes("Estante")) return <Package className="h-4 w-4" />
    if (tipo.includes("Cama") || tipo.includes("Quarto")) return <Bed className="h-4 w-4" />
    return <Home className="h-4 w-4" />
  }

  const enviarAcaoParaAdmin = (acao: string, clienteId: string | number, observacao?: string) => {
    // Simula envio para admin
    toast({
      title: "Ação registrada",
      description: `${acao} - Cliente ${clienteId}${observacao ? `: ${observacao}` : ""}`,
    })
  }

  const atualizarObservacao = (clienteId: number, observacao: string) => {
    setObservacoes((prev) => ({ ...prev, [clienteId]: observacao }))
    enviarAcaoParaAdmin("Observação atualizada", clienteId, observacao)
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Painel do Vendedor</h1>
                <p className="text-sm text-muted-foreground">Gerencie suas vendas de móveis</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-muted-foreground">Online</span>
              </div>
              <Badge variant="secondary">Vendedor</Badge>
            </div>
          </div>
        </header>

        <div className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="kanban">Pipeline de Vendas</TabsTrigger>
              <TabsTrigger value="metas">Minhas Metas</TabsTrigger>
              <TabsTrigger value="csat">Meu CSAT</TabsTrigger>
            </TabsList>

            <TabsContent value="kanban" className="space-y-6">
              {/* KPIs do Vendedor */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {kpisVendedor.map((kpi, index) => {
                  const IconComponent = kpi.icon
                  return (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium">{kpi.titulo}</p>
                              <Tooltip>
                                <TooltipTrigger>
                                  <HelpCircle className="h-3 w-3 text-muted-foreground" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="max-w-xs">{kpi.tooltip}</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <p className="text-2xl font-bold">{kpi.valor}</p>
                            <p className="text-xs text-muted-foreground">Meta: {kpi.meta}</p>
                          </div>
                          <IconComponent className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Kanban de Vendas de Móveis */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Pipeline de Vendas - Móveis
                        <Tooltip>
                          <TooltipTrigger>
                            <HelpCircle className="h-4 w-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              Acompanhe seus clientes em cada etapa da venda.
                              <br />
                              Ghost 👻 = clientes que sumiram após receber orçamento
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </CardTitle>
                      <CardDescription>Gerencie seus clientes por etapa da venda</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Novo Lead
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {colunas.map((coluna) => (
                      <div key={coluna.id} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${coluna.cor}`} />
                          <h3 className="font-medium text-sm">{coluna.titulo}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {coluna.clientes.length}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          {coluna.clientes.map((cliente) => (
                            <Card key={cliente.id} className="p-3 hover:shadow-md transition-shadow">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-medium text-sm">{cliente.nome}</h4>
                                  {getChannelIcon(cliente.canal)}
                                </div>

                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  {getTipoMovelIcon(cliente.tipoMovel)}
                                  <span>{cliente.tipoMovel}</span>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-medium text-green-600">{cliente.valorEstimado}</span>
                                  <div className="flex items-center gap-1">
                                    {getTemperaturaIcon(cliente.temperatura)}
                                    <span className="capitalize">{cliente.temperatura}</span>
                                  </div>
                                </div>

                                <div className="text-xs text-muted-foreground">
                                  <div className="flex items-center gap-1 mb-1">
                                    <Clock className="h-3 w-3" />
                                    <span>Há {cliente.ultimaInteracao}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <ArrowRight className="h-3 w-3" />
                                    <span>{cliente.proximaAcao}</span>
                                  </div>
                                </div>

                                {/* Campo de observação */}
                                <div className="space-y-2">
                                  <Textarea
                                    placeholder="Adicionar observação..."
                                    value={observacoes[cliente.id] || cliente.observacao || ""}
                                    onChange={(e) => atualizarObservacao(cliente.id, e.target.value)}
                                    className="text-xs min-h-[60px]"
                                  />
                                </div>

                                {/* Informações específicas do Ghost */}
                                {cliente.status === "ghost" && (
                                  <div className="bg-gray-50 p-2 rounded text-xs space-y-1">
                                    <div className="flex items-center gap-1 text-gray-600">
                                      <Ghost className="h-3 w-3" />
                                      <span>Ghost há {cliente.diasGhost} dias</span>
                                    </div>
                                    <p className="text-gray-500">{cliente.motivoGhost}</p>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="w-full text-xs h-6 bg-transparent"
                                      onClick={() => enviarAcaoParaAdmin("Cliente reativado", cliente.id)}
                                    >
                                      Reativar Cliente
                                    </Button>
                                  </div>
                                )}

                                <div className="flex gap-1">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1 text-xs h-6 bg-transparent"
                                    onClick={() => enviarAcaoParaAdmin("Contato realizado", cliente.id)}
                                  >
                                    <Phone className="h-3 w-3 mr-1" />
                                    Contatar
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1 text-xs h-6 bg-transparent"
                                    onClick={() => enviarAcaoParaAdmin("Visita agendada", cliente.id)}
                                  >
                                    <MapPin className="h-3 w-3 mr-1" />
                                    Visita
                                  </Button>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="metas" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    Minhas Metas do Mês
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">
                          Acompanhe seu progresso nas metas mensais.
                          <br />
                          Verde = meta batida, Amarelo = atenção, Vermelho = abaixo do esperado
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                  <CardDescription>Acompanhe seu desempenho mensal</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {kpisVendedor.map((meta, index) => {
                      const IconComponent = meta.icon
                      return (
                        <div key={index} className="text-center">
                          <div className="relative w-20 h-20 mx-auto mb-4">
                            <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                              <circle
                                cx="50"
                                cy="50"
                                r="35"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-muted"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="35"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={`${2 * Math.PI * 35}`}
                                strokeDashoffset={`${2 * Math.PI * 35 * (1 - meta.progresso / 100)}`}
                                className={
                                  meta.progresso >= 100
                                    ? "text-green-500"
                                    : meta.progresso >= 80
                                      ? "text-yellow-500"
                                      : "text-red-500"
                                }
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <IconComponent className="h-5 w-5 text-muted-foreground" />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xl font-bold">{meta.valor}</p>
                            <p className="text-sm font-medium">{meta.titulo}</p>
                            <p className="text-xs text-muted-foreground">Meta: {meta.meta}</p>
                            <div className="text-xs">
                              {meta.progresso >= 100 ? (
                                <Badge className="bg-green-100 text-green-800">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Meta Batida!
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">{meta.progresso}% da meta</span>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="csat" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      Meu CSAT
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">
                            CSAT = Customer Satisfaction Score
                            <br />
                            Nota média de satisfação dos seus clientes (1-5 estrelas)
                            <br />
                            Meta: manter acima de 4.5
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </CardTitle>
                    <CardDescription>Sua satisfação do cliente</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">4.8</div>
                      <div className="flex justify-center mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-5 w-5 ${star <= 5 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">Baseado em 24 avaliações</p>
                      <Badge className="bg-green-100 text-green-800 mt-2">Acima da meta!</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      Distribuição das Notas
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">
                            Mostra quantos clientes deram cada nota
                            <br />
                            5★ = Muito satisfeito
                            <br />
                            4★ = Satisfeito
                            <br />
                            3★ = Neutro
                            <br />
                            2★ = Insatisfeito
                            <br />
                            1★ = Muito insatisfeito
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </CardTitle>
                    <CardDescription>Suas avaliações detalhadas</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      { stars: 5, count: 18, percentage: 75 },
                      { stars: 4, count: 4, percentage: 17 },
                      { stars: 3, count: 2, percentage: 8 },
                      { stars: 2, count: 0, percentage: 0 },
                      { stars: 1, count: 0, percentage: 0 },
                    ].map((rating) => (
                      <div key={rating.stars} className="flex items-center gap-2">
                        <span className="text-sm w-8">{rating.stars}★</span>
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${rating.percentage}%` }} />
                        </div>
                        <span className="text-sm text-muted-foreground w-8">{rating.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TooltipProvider>
  )
}
