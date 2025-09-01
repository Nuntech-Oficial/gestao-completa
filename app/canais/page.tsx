"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  ArrowLeft,
  Instagram,
  Facebook,
  MessageCircle,
  Phone,
  Mail,
  Globe,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function CanaisPage() {
  const router = useRouter()

  const channels = [
    {
      id: "whatsapp",
      name: "WhatsApp Business",
      description: "API oficial do WhatsApp para empresas",
      icon: MessageCircle,
      status: "connected",
      lastSync: "2 min atrás",
      messages: 1247,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: "instagram",
      name: "Instagram Direct",
      description: "Mensagens diretas do Instagram",
      icon: Instagram,
      status: "connected",
      lastSync: "5 min atrás",
      messages: 856,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
    },
    {
      id: "facebook",
      name: "Facebook Messenger",
      description: "Mensagens do Facebook Messenger",
      icon: Facebook,
      status: "warning",
      lastSync: "2 horas atrás",
      messages: 432,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: "email",
      name: "Email",
      description: "Integração com email corporativo",
      icon: Mail,
      status: "connected",
      lastSync: "1 min atrás",
      messages: 2341,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: "telefone",
      name: "Telefone",
      description: "Sistema de telefonia integrado",
      icon: Phone,
      status: "disconnected",
      lastSync: "Nunca conectado",
      messages: 0,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      id: "website",
      name: "Chat do Site",
      description: "Widget de chat no website",
      icon: Globe,
      status: "connected",
      lastSync: "30 seg atrás",
      messages: 189,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case "disconnected":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <XCircle className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "connected":
        return "Conectado"
      case "warning":
        return "Atenção"
      case "disconnected":
        return "Desconectado"
      default:
        return "Desconhecido"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "disconnected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
              <h1 className="text-2xl font-bold text-foreground">Status dos Canais</h1>
              <p className="text-sm text-muted-foreground">Monitoramento e configuração dos canais de comunicação</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">6 Canais</Badge>
            <Badge variant="outline" className="bg-green-100 text-green-800">
              4 Ativos
            </Badge>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Canais Conectados", value: "4", color: "text-green-600" },
            { label: "Com Problemas", value: "1", color: "text-yellow-600" },
            { label: "Desconectados", value: "1", color: "text-red-600" },
            { label: "Mensagens Hoje", value: "5.065", color: "text-blue-600" },
          ].map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.color}`}>{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Channels Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((channel) => {
            const IconComponent = channel.icon
            return (
              <Card key={channel.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${channel.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${channel.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{channel.name}</CardTitle>
                        <CardDescription className="text-sm">{channel.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">{getStatusIcon(channel.status)}</div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Status:</span>
                    <Badge variant="outline" className={getStatusColor(channel.status)}>
                      {getStatusLabel(channel.status)}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Última sincronização:</span>
                    <span className="text-sm">{channel.lastSync}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Mensagens hoje:</span>
                    <span className="text-sm font-medium">{channel.messages.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium">Ativo:</span>
                    <Switch checked={channel.status === "connected"} />
                  </div>

                  <div className="flex gap-2 pt-2">
                    {channel.status === "connected" ? (
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Configurar
                      </Button>
                    ) : (
                      <Button size="sm" className="flex-1">
                        {channel.status === "warning" ? "Reparar" : "Conectar"}
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      Logs
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Connection Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como Conectar Novos Canais</CardTitle>
            <CardDescription>Instruções para configurar cada canal de comunicação</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-green-600" />
                  WhatsApp Business API
                </h4>
                <ol className="text-sm text-muted-foreground space-y-1 ml-6">
                  <li>1. Acesse o Meta Business Manager</li>
                  <li>2. Configure sua conta WhatsApp Business</li>
                  <li>3. Obtenha o token de acesso</li>
                  <li>4. Configure o webhook no sistema</li>
                </ol>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-pink-600" />
                  Instagram Direct
                </h4>
                <ol className="text-sm text-muted-foreground space-y-1 ml-6">
                  <li>1. Conecte sua conta Instagram Business</li>
                  <li>2. Autorize o acesso às mensagens</li>
                  <li>3. Configure as permissões necessárias</li>
                  <li>4. Teste a integração</li>
                </ol>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Facebook className="h-4 w-4 text-blue-600" />
                  Facebook Messenger
                </h4>
                <ol className="text-sm text-muted-foreground space-y-1 ml-6">
                  <li>1. Acesse o Facebook Developers</li>
                  <li>2. Crie um app para sua página</li>
                  <li>3. Configure o Messenger Platform</li>
                  <li>4. Defina os webhooks</li>
                </ol>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Phone className="h-4 w-4 text-orange-600" />
                  Sistema de Telefonia
                </h4>
                <ol className="text-sm text-muted-foreground space-y-1 ml-6">
                  <li>1. Configure seu provedor SIP</li>
                  <li>2. Defina os números de entrada</li>
                  <li>3. Configure o roteamento de chamadas</li>
                  <li>4. Teste a integração</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
