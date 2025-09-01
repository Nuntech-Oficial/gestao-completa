"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Activity,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Wifi,
  WifiOff,
} from "lucide-react"
import { toast } from "sonner"

interface LiveMetric {
  id: string
  title: string
  value: string | number
  change: string
  trend: "up" | "down" | "stable"
  icon: React.ReactNode
}

interface LiveEvent {
  id: string
  type: "ticket" | "sla" | "sale" | "system"
  message: string
  timestamp: Date
  priority: "low" | "medium" | "high" | "critical"
}

export function LiveUpdates() {
  const [isConnected, setIsConnected] = useState(true)
  const [metrics, setMetrics] = useState<LiveMetric[]>([
    {
      id: "1",
      title: "Atendimentos Ativos",
      value: 23,
      change: "+2",
      trend: "up",
      icon: <MessageSquare className="h-4 w-4" />,
    },
    {
      id: "2",
      title: "Agentes Online",
      value: 8,
      change: "0",
      trend: "stable",
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: "3",
      title: "TMA Atual",
      value: "7m 32s",
      change: "-45s",
      trend: "down",
      icon: <Clock className="h-4 w-4" />,
    },
    {
      id: "4",
      title: "Vendas Hoje",
      value: "R$ 12.450",
      change: "+R$ 890",
      trend: "up",
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ])

  const [events, setEvents] = useState<LiveEvent[]>([
    {
      id: "1",
      type: "ticket",
      message: "Novo ticket #1245 - Cliente Premium via WhatsApp",
      timestamp: new Date(Date.now() - 30000),
      priority: "high",
    },
    {
      id: "2",
      type: "sla",
      message: "Alerta SLA: Ticket #1240 - 5 minutos restantes",
      timestamp: new Date(Date.now() - 120000),
      priority: "critical",
    },
    {
      id: "3",
      type: "sale",
      message: "Venda concluída: R$ 2.890 - João Silva",
      timestamp: new Date(Date.now() - 300000),
      priority: "medium",
    },
  ])

  // Simular atualizações em tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular perda/reconexão ocasional
      if (Math.random() > 0.95) {
        setIsConnected(false)
        setTimeout(() => setIsConnected(true), 2000)
        return
      }

      // Atualizar métricas aleatoriamente
      if (Math.random() > 0.7) {
        setMetrics((prev) =>
          prev.map((metric) => {
            if (Math.random() > 0.5) {
              const change = Math.floor(Math.random() * 10) - 5
              let newValue = metric.value

              if (typeof metric.value === "number") {
                newValue = Math.max(0, metric.value + change)
              } else if (metric.id === "3") {
                // TMA - simular mudança em segundos
                const seconds = Math.floor(Math.random() * 600) + 300 // 5-15 min
                const minutes = Math.floor(seconds / 60)
                const remainingSeconds = seconds % 60
                newValue = `${minutes}m ${remainingSeconds}s`
              } else if (metric.id === "4") {
                // Vendas - simular mudança em valor
                const currentValue = Number.parseInt(metric.value.toString().replace(/[^\d]/g, ""))
                const newAmount = Math.max(0, currentValue + change * 100)
                newValue = `R$ ${newAmount.toLocaleString()}`
              }

              return {
                ...metric,
                value: newValue,
                change: change > 0 ? `+${change}` : change.toString(),
                trend: change > 0 ? "up" : change < 0 ? "down" : "stable",
              }
            }
            return metric
          }),
        )
      }

      // Adicionar novos eventos ocasionalmente
      if (Math.random() > 0.8) {
        const eventTypes = ["ticket", "sla", "sale", "system"] as const
        const priorities = ["low", "medium", "high", "critical"] as const
        const messages = [
          "Novo ticket via Instagram - Problema com entrega",
          "Cliente respondeu ticket #1250",
          "SLA próximo do limite - Ticket #1248",
          "Venda concluída - R$ 1.250",
          "Agente Maria Santos entrou online",
          "Backup automático concluído",
          "Alerta: Estoque baixo - Produto XYZ",
        ]

        const newEvent: LiveEvent = {
          id: Date.now().toString(),
          type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
          message: messages[Math.floor(Math.random() * messages.length)],
          timestamp: new Date(),
          priority: priorities[Math.floor(Math.random() * priorities.length)],
        }

        setEvents((prev) => [newEvent, ...prev.slice(0, 9)]) // Manter apenas 10 eventos

        // Mostrar toast para eventos críticos
        if (newEvent.priority === "critical") {
          toast.error("Alerta Crítico", {
            description: newEvent.message,
          })
        } else if (newEvent.priority === "high") {
          toast.warning("Atenção", {
            description: newEvent.message,
          })
        }
      }
    }, 5000) // Atualizar a cada 5 segundos

    return () => clearInterval(interval)
  }, [])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive"
      case "high":
        return "default"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      case "stable":
        return "text-muted-foreground"
      default:
        return "text-muted-foreground"
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / 60000)

    if (minutes < 1) return "agora"
    if (minutes < 60) return `${minutes}m atrás`
    const hours = Math.floor(minutes / 60)
    return `${hours}h atrás`
  }

  return (
    <div className="space-y-4">
      {/* Status de Conexão */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            {isConnected ? (
              <>
                <Wifi className="h-4 w-4 text-green-500" />
                <span className="text-green-600">Conectado - Atualizações em Tempo Real</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-red-500" />
                <span className="text-red-600">Reconectando...</span>
              </>
            )}
            <div className="ml-auto">
              <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Métricas em Tempo Real */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              {metric.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className={`text-xs ${getTrendColor(metric.trend)}`}>{metric.change} desde a última atualização</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feed de Eventos em Tempo Real */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Feed de Eventos ao Vivo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {events.map((event) => (
              <div key={event.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className="flex-shrink-0 mt-1">
                  {event.type === "ticket" && <MessageSquare className="h-4 w-4 text-blue-500" />}
                  {event.type === "sla" && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                  {event.type === "sale" && <TrendingUp className="h-4 w-4 text-green-500" />}
                  {event.type === "system" && <CheckCircle className="h-4 w-4 text-gray-500" />}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{event.message}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={getPriorityColor(event.priority)} className="text-xs">
                      {event.priority}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{formatTimeAgo(event.timestamp)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ações Rápidas */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            <Button size="sm" variant="outline">
              <MessageSquare className="h-4 w-4 mr-2" />
              Ver Atendimentos
            </Button>
            <Button size="sm" variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Alertas SLA
            </Button>
            <Button size="sm" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Dashboard Vendas
            </Button>
            <Button size="sm" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Agentes Online
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
