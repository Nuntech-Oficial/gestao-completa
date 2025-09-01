"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, MessageSquare, AlertTriangle, TrendingUp, CheckCircle, X, Settings } from "lucide-react"
import { toast } from "sonner"

interface Notification {
  id: string
  type: "ticket" | "sla" | "sale" | "system" | "message"
  title: string
  description: string
  timestamp: Date
  read: boolean
  priority: "low" | "medium" | "high" | "critical"
  actionUrl?: string
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "ticket",
      title: "Novo ticket atribuído",
      description: "Ticket #1234 - Cliente João Silva via WhatsApp",
      timestamp: new Date(Date.now() - 120000), // 2 min ago
      read: false,
      priority: "high",
      actionUrl: "/atendimentos",
    },
    {
      id: "2",
      type: "sla",
      title: "SLA próximo do limite",
      description: "Ticket #1230 - Restam 15 minutos para resposta",
      timestamp: new Date(Date.now() - 300000), // 5 min ago
      read: false,
      priority: "critical",
      actionUrl: "/atendimentos",
    },
    {
      id: "3",
      type: "message",
      title: "Nova mensagem recebida",
      description: "Cliente Maria Santos respondeu via Instagram",
      timestamp: new Date(Date.now() - 480000), // 8 min ago
      read: true,
      priority: "medium",
      actionUrl: "/atendimentos",
    },
    {
      id: "4",
      type: "sale",
      title: "Venda concluída",
      description: "R$ 2.890 - Produto Premium vendido",
      timestamp: new Date(Date.now() - 900000), // 15 min ago
      read: true,
      priority: "medium",
      actionUrl: "/pipeline",
    },
    {
      id: "5",
      type: "system",
      title: "Backup concluído",
      description: "Backup automático realizado com sucesso",
      timestamp: new Date(Date.now() - 7200000), // 2h ago
      read: true,
      priority: "low",
    },
  ])

  const [isOpen, setIsOpen] = useState(false)

  // Simular novas notificações
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.85) {
        // 15% chance a cada 10 segundos
        const newNotification: Notification = {
          id: Date.now().toString(),
          type: ["ticket", "sla", "message", "sale"][Math.floor(Math.random() * 4)] as any,
          title: "Nova notificação",
          description: `Evento gerado automaticamente às ${new Date().toLocaleTimeString()}`,
          timestamp: new Date(),
          read: false,
          priority: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as any,
        }

        setNotifications((prev) => [newNotification, ...prev.slice(0, 19)]) // Manter apenas 20

        // Toast para notificações importantes
        if (newNotification.priority === "high" || newNotification.priority === "critical") {
          toast.info(newNotification.title, {
            description: newNotification.description,
          })
        }
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "ticket":
        return <MessageSquare className="h-4 w-4 text-blue-500" />
      case "sla":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case "sale":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "message":
        return <MessageSquare className="h-4 w-4 text-purple-500" />
      case "system":
        return <CheckCircle className="h-4 w-4 text-gray-500" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-blue-500"
      case "low":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / 60000)

    if (minutes < 1) return "agora"
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h`
    const days = Math.floor(hours / 24)
    return `${days}d`
  }

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id)
    if (notification.actionUrl) {
      window.location.href = notification.actionUrl
    }
    setIsOpen(false)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notificações</span>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs h-6">
                Marcar todas como lidas
              </Button>
            )}
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <Settings className="h-3 w-3" />
            </Button>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <ScrollArea className="h-96">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">Nenhuma notificação</div>
          ) : (
            <div className="space-y-1">
              {notifications.map((notification, index) => (
                <div key={notification.id}>
                  <div
                    className={`flex items-start gap-3 p-3 hover:bg-muted/50 cursor-pointer ${
                      !notification.read ? "bg-muted/30" : ""
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>
                    <div className="flex-1 space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">{notification.title}</p>
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`} />
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{notification.description}</p>
                      <p className="text-xs text-muted-foreground">{formatTimeAgo(notification.timestamp)}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeNotification(notification.id)
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  {index < notifications.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-center justify-center cursor-pointer"
          onClick={() => {
            window.location.href = "/notificacoes"
            setIsOpen(false)
          }}
        >
          Ver todas as notificações
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
