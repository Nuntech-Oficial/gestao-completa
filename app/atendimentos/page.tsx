"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  MessageSquare,
  Phone,
  ArrowLeft,
  Instagram,
  Facebook,
  MessageCircle,
  Send,
  Paperclip,
  Smile,
  CheckCheck,
  Tag,
  HelpCircle,
  Ghost,
  Clock,
  DollarSign,
  MessageSquareText,
  UserCheck,
  Package,
  Save,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function AtendimentosPage() {
  const router = useRouter()
  const [selectedChat, setSelectedChat] = useState(1)
  const [message, setMessage] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")
  const [numeroPedido, setNumeroPedido] = useState("")
  const [observacoes, setObservacoes] = useState("")

  const availableTags = [
    { value: "novo-lead", label: "Novo Lead", color: "bg-blue-100 text-blue-800", icon: UserCheck },
    { value: "contato-feito", label: "Contato Feito", color: "bg-green-100 text-green-800", icon: MessageSquareText },
    {
      value: "orcamento-enviado",
      label: "Orçamento Enviado",
      color: "bg-yellow-100 text-yellow-800",
      icon: DollarSign,
    },
    { value: "negociacao", label: "Negociação", color: "bg-orange-100 text-orange-800", icon: MessageSquare },
    { value: "fechado", label: "Fechado", color: "bg-emerald-100 text-emerald-800", icon: CheckCheck },
    { value: "ghost", label: "Ghost 👻", color: "bg-gray-100 text-gray-800", icon: Ghost },
  ]

  const conversations = [
    {
      id: 1,
      name: "Maria Santos",
      channel: "whatsapp",
      lastMessage: "Gostaria de ver modelos de sofá retrátil...",
      time: "2 min",
      status: "active",
      tag: "orcamento-enviado",
      unread: 2,
      avatar: "MS",
      product: "Sofá Retrátil Premium",
      numeroPedido: "PED-2024-015",
      observacoes: "Cliente interessado em cor cinza, prazo de entrega importante",
    },
    {
      id: 2,
      name: "João Silva",
      channel: "instagram",
      lastMessage: "Qual o prazo para cozinha planejada?",
      time: "5 min",
      status: "pending",
      tag: "contato-feito",
      unread: 1,
      avatar: "JS",
      product: "Cozinha Planejada",
      numeroPedido: "",
      observacoes: "Primeiro contato, aguardando medidas da cozinha",
    },
    {
      id: 3,
      name: "Ana Costa",
      channel: "facebook",
      lastMessage: "Preciso de orçamento para guarda-roupa...",
      time: "8 min",
      status: "active",
      tag: "negociacao",
      unread: 0,
      avatar: "AC",
      product: "Guarda-roupa Planejado",
      numeroPedido: "PED-2024-016",
      observacoes: "Negociando desconto, cliente sensível ao preço",
    },
    {
      id: 4,
      name: "Pedro Lima",
      channel: "whatsapp",
      lastMessage: "Sumiu após receber orçamento...",
      time: "3 dias",
      status: "ghost",
      tag: "ghost",
      unread: 0,
      avatar: "PL",
      product: "Mesa de Jantar",
      numeroPedido: "",
      observacoes: "Cliente ghost - não responde há 3 dias após orçamento",
    },
    {
      id: 5,
      name: "Carla Souza",
      channel: "instagram",
      lastMessage: "Fechou compra do rack para TV!",
      time: "1 hora",
      status: "resolved",
      tag: "fechado",
      unread: 0,
      avatar: "CS",
      product: "Rack para TV",
      numeroPedido: "PED-2024-017",
      observacoes: "Venda fechada! Cliente muito satisfeito com atendimento",
    },
  ]

  const messages = [
    {
      id: 1,
      sender: "customer",
      content: "Olá! Gostaria de saber mais sobre sofás retráteis que vi no Instagram.",
      time: "14:30",
      status: "read",
    },
    {
      id: 2,
      sender: "agent",
      content:
        "Olá Maria! Fico feliz em ajudar. Temos vários modelos de sofás retráteis. Você tem alguma preferência de tamanho ou cor?",
      time: "14:32",
      status: "read",
    },
    {
      id: 3,
      sender: "customer",
      content: "Preciso de um sofá para 5 pessoas, cor cinza ou bege. Qual o preço?",
      time: "14:35",
      status: "read",
    },
    {
      id: 4,
      sender: "agent",
      content:
        "Perfeito! Temos o modelo Premium 5 lugares:\n\n• Cor cinza: R$ 2.890,00\n• Cor bege: R$ 2.890,00\n\nFormas de pagamento:\n• À vista: 10% desconto (R$ 2.601,00)\n• Cartão: até 18x sem juros\n• PIX: 5% desconto (R$ 2.745,50)",
      time: "14:36",
      status: "read",
    },
    {
      id: 5,
      sender: "customer",
      content: "Interessante! Vocês fazem entrega e montagem?",
      time: "14:38",
      status: "delivered",
    },
  ]

  const getChannelIcon = (channel: string) => {
    switch (channel) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-blue-100 text-blue-800"
      case "ghost":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo"
      case "pending":
        return "Pendente"
      case "resolved":
        return "Fechado"
      case "ghost":
        return "Ghost 👻"
      default:
        return status
    }
  }

  const getTagInfo = (tagValue: string) => {
    return availableTags.find((tag) => tag.value === tagValue) || availableTags[0]
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Enviando mensagem:", message)
      setMessage("")
    }
  }

  const handleTagChange = (tagValue: string) => {
    setSelectedTag(tagValue)
    console.log("Tag alterada para:", tagValue)
  }

  const handleSalvarPedido = () => {
    const clienteAtual = conversations.find((c) => c.id === selectedChat)
    console.log("Salvando informações do pedido:", {
      cliente: clienteAtual?.name,
      numeroPedido,
      observacoes,
      timestamp: new Date().toISOString(),
    })
    alert("Informações salvas! Dados enviados para o painel administrativo.")
  }

  const filteredConversations = conversations.filter((conv) => {
    if (activeFilter === "all") return true
    if (activeFilter === "active") return conv.status === "active"
    if (activeFilter === "pending") return conv.status === "pending"
    if (activeFilter === "ghost") return conv.tag === "ghost"
    if (activeFilter === "orcamento-enviado") return conv.tag === "orcamento-enviado"
    if (activeFilter === "negociacao") return conv.tag === "negociacao"
    if (activeFilter === "fechado") return conv.tag === "fechado"
    return true
  })

  const clienteAtual = conversations.find((c) => c.id === selectedChat)

  // useEffect to update numeroPedido and observacoes when selectedChat changes
  useEffect(() => {
    if (clienteAtual) {
      setNumeroPedido(clienteAtual.numeroPedido || "")
      setObservacoes(clienteAtual.observacoes || "")
    }
  }, [selectedChat])

  return (
    <TooltipProvider>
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
                <h1 className="text-2xl font-bold text-foreground">Minha Fila de Atendimentos</h1>
                <p className="text-sm text-muted-foreground">Gestão de vendas de móveis</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {filteredConversations.filter((c) => c.status === "active").length} Ativos
              </Badge>
              <Badge variant="outline">
                {filteredConversations.filter((c) => c.status === "pending").length} Pendentes
              </Badge>
              <Badge variant="destructive">
                {filteredConversations.filter((c) => c.tag === "ghost").length} Ghost 👻
              </Badge>
            </div>
          </div>
        </header>

        <div className="flex h-[calc(100vh-80px)]">
          {/* Sidebar - Lista de Conversas */}
          <div className="w-80 border-r bg-card">
            <div className="p-4 border-b">
              <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-2">
                  <TabsTrigger value="all">Todos</TabsTrigger>
                  <TabsTrigger value="active">Ativos</TabsTrigger>
                </TabsList>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="ghost">
                    <Ghost className="h-3 w-3 mr-1" />
                    Ghost
                  </TabsTrigger>
                  <TabsTrigger value="orcamento-enviado">Orçamentos</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <ScrollArea className="h-full">
              <div className="p-2">
                {filteredConversations.map((conv) => {
                  const tagInfo = getTagInfo(conv.tag)
                  return (
                    <div
                      key={conv.id}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
                        selectedChat === conv.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                      }`}
                      onClick={() => setSelectedChat(conv.id)}
                    >
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="text-xs">{conv.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1">{getChannelIcon(conv.channel)}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium truncate text-sm">{conv.name}</p>
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-muted-foreground">{conv.time}</span>
                            {conv.unread > 0 && (
                              <Badge
                                variant="destructive"
                                className="h-5 w-5 p-0 text-xs flex items-center justify-center"
                              >
                                {conv.unread}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mb-1">{conv.product}</p>
                        {conv.numeroPedido && (
                          <p className="text-xs font-mono text-blue-600 mb-1">{conv.numeroPedido}</p>
                        )}
                        <p className="text-xs text-muted-foreground truncate mb-2">{conv.lastMessage}</p>
                        <Badge variant="outline" className={`text-xs ${tagInfo.color}`}>
                          {tagInfo.label}
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="border-b bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>MS</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">Maria Santos</h3>
                      {getChannelIcon("whatsapp")}
                    </div>
                    <p className="text-sm text-muted-foreground">Sofá Retrátil Premium</p>
                    {clienteAtual?.numeroPedido && (
                      <p className="text-xs font-mono text-blue-600">{clienteAtual.numeroPedido}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={selectedTag} onValueChange={handleTagChange}>
                    <SelectTrigger className="w-40">
                      <Tag className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Alterar Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTags.map((tag) => {
                        const IconComponent = tag.icon
                        return (
                          <SelectItem key={tag.value} value={tag.value}>
                            <div className="flex items-center gap-2">
                              <IconComponent className="h-4 w-4" />
                              {tag.label}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Ligar
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === "agent" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.sender === "agent" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-xs opacity-70">{msg.time}</span>
                        {msg.sender === "agent" && (
                          <CheckCheck className={`h-3 w-3 ${msg.status === "read" ? "text-blue-400" : "opacity-70"}`} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t bg-card p-4">
              <div className="flex items-end gap-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Smile className="h-4 w-4" />
                </Button>
                <div className="flex-1">
                  <Textarea
                    placeholder="Digite sua mensagem..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[40px] max-h-32 resize-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                </div>
                <Button onClick={handleSendMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Button variant="ghost" size="sm" className="text-xs">
                  📏 Medidas disponíveis
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  🚚 Entrega e montagem
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  💳 Formas de pagamento
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  📋 Enviar orçamento
                </Button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Customer Info */}
          <div className="w-80 border-l bg-card">
            <div className="p-4">
              <h3 className="font-medium mb-4">Informações do Cliente</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <Avatar className="h-16 w-16 mx-auto mb-2">
                    <AvatarFallback>MS</AvatarFallback>
                  </Avatar>
                  <h4 className="font-medium">Maria Santos</h4>
                  <p className="text-sm text-muted-foreground">Cliente desde 2023</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Telefone</label>
                    <p className="text-sm text-muted-foreground">(11) 99999-9999</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-sm text-muted-foreground">maria@email.com</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium flex items-center gap-1">
                      Status
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-3 w-3" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Status atual do cliente no funil de vendas</p>
                        </TooltipContent>
                      </Tooltip>
                    </label>
                    <Badge variant="outline" className="ml-2 bg-yellow-100 text-yellow-800">
                      Orçamento Enviado
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Produto de Interesse</label>
                    <p className="text-sm text-muted-foreground">Sofá Retrátil Premium 5 lugares</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Valor do Orçamento</label>
                    <p className="text-sm text-muted-foreground">R$ 2.890,00</p>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Controle de Pedido
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium flex items-center gap-1">
                          Número do Pedido
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Número único para rastreamento do pedido</p>
                            </TooltipContent>
                          </Tooltip>
                        </label>
                        <Input
                          placeholder="Ex: PED-2024-001"
                          value={numeroPedido}
                          onChange={(e) => setNumeroPedido(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium flex items-center gap-1">
                          Observações
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="h-3 w-3" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Anotações importantes sobre o cliente/pedido</p>
                            </TooltipContent>
                          </Tooltip>
                        </label>
                        <Textarea
                          placeholder="Ex: Cliente prefere entrega pela manhã..."
                          value={observacoes}
                          onChange={(e) => setObservacoes(e.target.value)}
                          className="mt-1 min-h-[80px]"
                        />
                      </div>
                      <Button
                        onClick={handleSalvarPedido}
                        className="w-full"
                        size="sm"
                        disabled={!numeroPedido.trim() && !observacoes.trim()}
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Salvar Informações
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Histórico de Atendimentos</h4>
                  <div className="space-y-2">
                    {[
                      { date: "15/12", channel: "whatsapp", subject: "Dúvida sobre medidas" },
                      { date: "10/12", channel: "whatsapp", subject: "Solicitação de orçamento" },
                      { date: "05/12", channel: "whatsapp", subject: "Primeira consulta" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                        {getChannelIcon(item.channel)}
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium">{item.subject}</p>
                          <p className="text-xs text-muted-foreground">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Ações Rápidas</h4>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Enviar Novo Orçamento
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Clock className="h-4 w-4 mr-2" />
                      Agendar Visita
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Ghost className="h-4 w-4 mr-2" />
                      Marcar como Ghost
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
